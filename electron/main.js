import { app, BrowserWindow, shell, ipcMain, Menu } from 'electron';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs/promises';
import fsSync from 'fs';
import OpenClawManager from './openclaw-manager.js';
import { OpenClawClient } from 'openclaw-node';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const isDev = !app.isPackaged;
let mainWindow = null;
let openClawManager = null;
let aiClient = null;

async function initAIClient(maxRetries = 5, retryDelay = 3000) {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      console.log(`🔌 AI 客户端连接尝试 ${attempt}/${maxRetries}...`);
      
      // 首先检查网关是否健康（HTTP健康检查）- 使用现有18789端口
      try {
        console.log('🩺 检查网关健康状态（端口18789）...');
        const healthResponse = await fetch('http://127.0.0.1:18789/overview', {
          method: 'GET',
          timeout: 5000
        });
        if (healthResponse.ok) {
          const healthData = await healthResponse.json();
          console.log('✅ 网关健康检查通过（端口18789）:', {
            status: healthResponse.status,
            version: healthData.version || 'unknown'
          });
        } else {
          console.warn(`⚠️ 网关健康检查返回非200状态: ${healthResponse.status}`);
        }
      } catch (healthError) {
        console.warn('⚠️ 网关健康检查失败（端口18789，继续尝试连接）:', healthError.message);
      }
      
      // 连接到现有gateway（端口18789），使用ClawX网关
      console.log('🔗 创建 OpenClawClient 实例（端口18789）...');
      aiClient = new OpenClawClient({ 
        url: 'ws://127.0.0.1:18789',
        token: 'clawx-44eabb15036abeea5a48af9c2bfe9b80',
        autoReconnect: true,
        maxReconnectAttempts: 5
      });
      
      // 设置更长的超时时间（网关启动可能较慢）
      const timeoutPromise = new Promise((_, reject) => {
        setTimeout(() => reject(new Error('连接超时 (30秒)')), 30000);
      });
      
      console.log('⏱️  开始 WebSocket 连接（最长等待30秒）...');
      await Promise.race([aiClient.connect(), timeoutPromise]);
      
      console.log('✅ AI 客户端已连接到外部gateway (18789)');
      console.log('📡 连接详情:', {
        url: 'ws://127.0.0.1:18789',
        clientId: 'one-person-company-electron',
        platform: 'electron'
      });
      
      // 验证连接状态
      if (aiClient && aiClient.connected) {
        console.log('🔗 AI 客户端连接状态: connected');
      } else {
        console.warn('⚠️ AI 客户端连接状态: 未连接');
      }
      
      // 测试一个简单请求验证连接可用性
      try {
        console.log('🧪 发送测试请求验证连接...');
        const testResponse = await aiClient.chatSync('ping', {
          sessionKey: 'connection-test',
          agentId: 'main'
        });
        console.log('✅ 连接测试成功，响应:', testResponse.substring(0, 50) + (testResponse.length > 50 ? '...' : ''));
      } catch (testError) {
        console.warn('⚠️ 连接测试失败（但连接已建立）:', testError.message);
      }
      
      return; // 连接成功，退出函数
      
    } catch (err) {
      console.error(`❌ AI 客户端连接尝试 ${attempt} 失败:`, err.message);
      console.error('🔍 完整错误:', err);
      
      // 清理失败的客户端实例
      if (aiClient) {
        try {
          await aiClient.disconnect();
        } catch (disconnectError) {
          // 忽略断开连接错误
        }
        aiClient = null;
      }
      
      if (attempt < maxRetries) {
        const nextDelay = retryDelay * attempt; // 指数退避
        console.log(`⏳ ${nextDelay / 1000} 秒后重试（指数退避）...`);
        await new Promise(resolve => setTimeout(resolve, nextDelay));
      } else {
        console.error('❌ AI 客户端连接最终失败，所有重试已用尽');
        console.error('💡 诊断信息：');
        console.error('   1. 网关状态: openclaw gateway status');
        console.error('   2. 端口检查: curl http://127.0.0.1:18789/overview');
        console.error('   3. WebSocket测试: node test-stream.mjs');
        console.error('   4. 网关日志: type %TEMP%\openclaw\openclaw-*.log');
        console.error('   5. 防火墙/网络安全软件可能阻止连接');
        
        // 保持 aiClient 为 null，让后续调用可以重试
        aiClient = null;
        throw err; // 向上抛出错误
      }
    }
  }
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 1200,
    minHeight: 800,
    title: '一人公司',
    icon: path.join(__dirname, '../public/favicon.ico'),
    frame: false,
    resizable: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js'),
      webSecurity: false, // 开发环境禁用 CORS
    },
    show: false,
    backgroundColor: '#0f0f0f',
  });

  mainWindow.on('maximize', () => {
    mainWindow.webContents.send('window-maximized');
  });
  mainWindow.on('unmaximize', () => {
    mainWindow.webContents.send('window-unmaximized');
  });

  if (isDev) {
    mainWindow.loadURL('http://localhost:5174');
    mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));
  }

  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
    if (isDev) mainWindow.webContents.openDevTools();
  });

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('http://') || url.startsWith('https://')) {
      shell.openExternal(url);
    }
    return { action: 'deny' };
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(async () => {
  Menu.setApplicationMenu(null);
  createWindow();

  openClawManager = new OpenClawManager(app.getPath('userData'), isDev);
  try {
    await openClawManager.start();
    console.log('OpenClaw 启动流程完成');
  } catch (err) {
    console.error('OpenClaw 启动失败:', err);
  }

  // 初始化 AI 客户端（WebSocket 连接）
  await initAIClient();

  openClawManager.on('log', (msg) => {
    if (mainWindow) mainWindow.webContents.send('ai-engine-log', msg);
  });
  openClawManager.on('started', () => {
    if (mainWindow) mainWindow.webContents.send('ai-engine-status', 'running');
  });
  openClawManager.on('stopped', () => {
    if (mainWindow) mainWindow.webContents.send('ai-engine-status', 'stopped');
  });

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (openClawManager) openClawManager.stop();
  if (aiClient) aiClient.disconnect();
  if (process.platform !== 'darwin') app.quit();
});

// 窗口控制 IPC
ipcMain.on('window-minimize', () => mainWindow?.minimize());
ipcMain.on('window-maximize', () => {
  if (mainWindow) {
    if (mainWindow.isMaximized()) mainWindow.unmaximize();
    else mainWindow.maximize();
  }
});
ipcMain.on('window-close', () => mainWindow?.close());
ipcMain.handle('window-is-maximized', () => mainWindow?.isMaximized() || false);
ipcMain.on('window-set-resizable', (_, resizable) => mainWindow?.setResizable(resizable));

// AI Engine IPC
ipcMain.handle('ai-engine-start', () => openClawManager?.start());
ipcMain.handle('ai-engine-stop', () => openClawManager?.stop());
ipcMain.handle('ai-engine-restart', () => openClawManager?.restart());
ipcMain.handle('ai-engine-status', () => openClawManager?.getStatus());
ipcMain.handle('ai-engine-set-apikey', (_, provider, key) => openClawManager?.setApiKey(provider, key));

ipcMain.handle('sync-models', async (_, models) => {
  if (!openClawManager) return { success: false };
  const configDir = openClawManager.configDir;
  const configPath = path.join(configDir, 'openclaw.json');
  let config = {};
  try {
    const content = await fs.readFile(configPath, 'utf8');
    config = JSON.parse(content);
  } catch (e) {}
  const modelsObj = {};
  for (const m of models) {
    modelsObj[m.model] = { provider: m.provider, apiKey: m.apiKey };
    if (m.baseUrl) modelsObj[m.model].baseUrl = m.baseUrl;
  }
  config.models = modelsObj;
  await fs.writeFile(configPath, JSON.stringify(config, null, 2));
  await openClawManager.restart();
  return { success: true };
});

// AI 消息处理 - 使用真正的 OpenClaw SDK（同步版本，兼容性保证）
ipcMain.handle('send-ai-message', async (event, userMessage) => {
  console.log('📨 收到前端消息（同步）:', userMessage);
  
  try {
    // 检查 AI 客户端是否已连接
    if (!aiClient) {
      console.warn('⚠️ AI 客户端未初始化，尝试重新连接...');
      await initAIClient();
    }
    
    // 放松连接状态检查：即使 connected 为 false，也尝试发送请求
    if (!aiClient) {
      throw new Error('AI 客户端未初始化');
    }
    
    console.log('🔄 通过 OpenClaw SDK 发送消息（同步）...');
    console.log('🔍 AI 客户端状态:', { 
      connected: aiClient.connected,
      hasClient: !!aiClient,
      url: 'ws://127.0.0.1:18789'
    });
    
    // 使用 chatSync 获取同步响应（尝试不同thinking模式）
 // const thinkingMode = 'verbose'; // 尝试不同模式
    let response;
    try {
      response = await aiClient.chatSync(userMessage, {
        sessionKey: 'one-person-company-session',
        agentId: 'main',
        thinking: thinkingMode
      });
    } catch (paramError) {
      console.warn('⚠️ chatSync thinking参数可能无效，尝试不带thinking参数:', paramError.message);
      response = await aiClient.chatSync(userMessage, {
        sessionKey: 'one-person-company-session',
        agentId: 'main'
      });
    }
    
    console.log('✅ OpenClaw 响应:', response.substring(0, 100) + (response.length > 100 ? '...' : ''));
    
    return response;
    
  } catch (error) {
    console.error('❌ AI 消息处理失败:', error);
    
    // 提供有意义的错误信息
    let errorMessage = `抱歉，处理消息时出错: ${error.message}`;
    
    // 如果是连接错误，提供更具体的建议
    if (error.message.includes('连接') || error.message.includes('connect') || error.message.includes('AI 客户端')) {
      errorMessage += '\n\n可能原因：\n1. OpenClaw 网关未启动\n2. 网关地址/端口不正确\n3. 认证令牌无效'; 
    }
    
    return errorMessage;
  }
});

// AI 流式消息处理 - 支持事件流
ipcMain.handle('send-ai-message-stream', async (event, { messageId, content, sessionKey = 'one-person-company-session' }) => {
  console.log('🌊 收到前端流式消息请求:', { messageId, content: content.substring(0, 50) + (content.length > 50 ? '...' : '') });
  
  try {
    // 检查 AI 客户端是否已连接
    if (!aiClient) {
      console.warn('⚠️ AI 客户端未初始化，尝试重新连接...');
      await initAIClient();
    }
    
    // 放松连接状态检查：即使 connected 为 false，也尝试发送请求
    if (!aiClient) {
      throw new Error('AI 客户端未初始化');
    }
    
    console.log('🔍 AI 客户端状态:', { 
      connected: aiClient.connected,
      hasClient: !!aiClient,
      url: 'ws://127.0.0.1:18789',
      messageId,
      contentLength: content.length
    });
    
    // 尝试使用ClawX的会话key格式：agent:main:xxx
    // 这可能是关键差异
    const clawxSessionKey = 'agent:main:one-person-company';
    console.log(`🔑 使用ClawX格式会话key: ${clawxSessionKey}`);
    
    // ⚠️ 关键发现：JSONL文件显示当前会话thinkingLevel="off"
    // 必须设置为adaptive/high才能收到thinking内容
    console.log('🔥 关键：JSONL文件显示thinkingLevel="off"，必须设置为adaptive/high');
    
    // 🔥 关键修复：模仿ClawX的正确方式
    // 1. 设置会话thinkingLevel
    // 2. 使用正确的RPC调用
    // 3. 监听WebSocket事件获取thinking内容
    
    console.log('🔥 使用ClawX正确方式：设置会话thinkingLevel + RPC调用 + 事件监听');
    
    // 1. 设置会话thinkingLevel（ClawX方式）
    try {
      console.log('🔧 设置会话thinkingLevel为high...');
      if (aiClient.rpc) {
        const sessionResult = await aiClient.rpc('sessions.update', {
          sessionKey: clawxSessionKey,
          thinkingLevel: 'high'
        });
        console.log('✅ 会话thinkingLevel设置为high成功:', sessionResult);
        
        // 验证设置是否生效
        try {
          const sessionInfo = await aiClient.rpc('sessions.list', {});
          console.log('🔍 当前会话列表:', JSON.stringify(sessionInfo, null, 2).substring(0, 300) + (JSON.stringify(sessionInfo).length > 300 ? '...' : ''));
          
          // 查找当前会话的thinkingLevel
          if (sessionInfo && sessionInfo.sessions && Array.isArray(sessionInfo.sessions)) {
            const currentSession = sessionInfo.sessions.find(s => s.key === clawxSessionKey);
            if (currentSession) {
              console.log(`📊 当前会话thinkingLevel: ${currentSession.thinkingLevel || '未设置'}`);
            } else {
              console.warn('⚠️ 未找到当前会话信息');
            }
          }
        } catch (verifyError) {
          console.warn('⚠️ 验证会话设置失败:', verifyError.message);
        }
      } else {
        console.warn('⚠️ aiClient.rpc方法不可用，无法设置thinkingLevel');
        
        // 备用方案：尝试不同的设置方法
        console.log('🔧 尝试备用方案：通过chat调用设置thinking参数...');
      }
    } catch (err) {
      console.warn('⚠️ 设置thinkingLevel失败:', err.message);
      console.warn('⚠️ 错误详情:', err.stack);
      
      // 尝试其他thinkingLevel值
      const thinkingValues = ['adaptive', 'medium', 'high'];
      for (const value of thinkingValues) {
        try {
          console.log(`🔧 尝试thinking="${value}"...`);
          // 简单的测试调用
          const testResult = await aiClient.chat('ping', {
            sessionKey: clawxSessionKey,
            agentId: 'main',
            thinking: value
          });
          console.log(`✅ thinking="${value}" 被接受，响应长度: ${testResult?.length || 0}`);
          break;
        } catch (thinkingError) {
          console.log(`❌ thinking="${value}" 失败: ${thinkingError.message}`);
        }
      }
    }
    
    console.log('🌀 开始流式处理...');
    
    // 🔥 关键修复：添加WebSocket事件监听器（模仿ClawX）
    console.log('🔌 设置WebSocket事件监听器...');
    
    // 存储当前消息的runId，用于关联事件
    let currentRunId = null;
    let thinkingSent = false;
    let eventCount = 0;
    
    // 事件处理函数
    const handleAgentEvent = (eventData) => {
      eventCount++;
      try {
        console.log(`📥 收到WebSocket事件 #${eventCount}:`, eventData.event || 'unknown');
        console.log('🔍 事件完整结构:', JSON.stringify(eventData, null, 2).substring(0, 500) + (JSON.stringify(eventData).length > 500 ? '...' : ''));
        
        // 🔍 深度调试：探索所有可能的thinking字段位置
        const findThinkingInObject = (obj, path = '') => {
          if (!obj || typeof obj !== 'object') return null;
          
          // 直接查找thinking字段
          if (obj.thinking && typeof obj.thinking === 'string') {
            return { path, thinking: obj.thinking };
          }
          
          // 查找content数组中的thinking块
          if (Array.isArray(obj.content)) {
            for (let i = 0; i < obj.content.length; i++) {
              const block = obj.content[i];
              if (block && block.type === 'thinking' && block.thinking) {
                return { path: `${path}.content[${i}]`, thinking: block.thinking };
              }
            }
          }
          
          // 递归查找
          for (const key in obj) {
            if (key !== 'payload' && obj.hasOwnProperty(key)) {
              const result = findThinkingInObject(obj[key], path ? `${path}.${key}` : key);
              if (result) return result;
            }
          }
          
          return null;
        };
        
        if (eventData.event === 'agent') {
          const payload = eventData.payload || {};
          const data = payload.data || {};
          
          // 记录runId
          if (payload.runId && !currentRunId) {
            currentRunId = payload.runId;
            console.log(`📝 关联runId: ${currentRunId}`);
          }
          
          // 🔍 深度搜索thinking内容
          console.log('🔍 深度搜索thinking内容...');
          const thinkingResult = findThinkingInObject(eventData);
          
          if (thinkingResult) {
            console.log(`🧠 找到thinking内容 (位置: ${thinkingResult.path}): ${thinkingResult.thinking.substring(0, 100)}...`);
            
            // 发送thinking事件到前端
            if (mainWindow && !thinkingSent) {
              mainWindow.webContents.send('ai-stream-event', {
                messageId,
                type: 'thinking',
                data: { 
                  text: thinkingResult.thinking,
                  reasoning: thinkingResult.thinking,
                  runId: messageId
                },
                timestamp: Date.now()
              });
              console.log(`✅ 已发送WebSocket thinking事件，内容长度: ${thinkingResult.thinking.length}`);
              thinkingSent = true;
            }
          } else {
            console.log('ℹ️ 未在事件中找到thinking内容');
            
            // 尝试其他可能的字段位置
            const possibleThinkingPaths = [
              'data.thinking',
              'data.content',
              'payload.thinking',
              'payload.data.thinking',
              'payload.data.content'
            ];
            
            for (const path of possibleThinkingPaths) {
              const parts = path.split('.');
              let value = eventData;
              for (const part of parts) {
                if (value && value[part] !== undefined) {
                  value = value[part];
                } else {
                  value = null;
                  break;
                }
              }
              
              if (value && typeof value === 'string') {
                console.log(`🔍 在路径 ${path} 找到字符串值: ${value.substring(0, 50)}...`);
              } else if (Array.isArray(value)) {
                console.log(`🔍 在路径 ${path} 找到数组，长度: ${value.length}`);
              }
            }
          }
        }
      } catch (err) {
        console.warn('⚠️ 处理WebSocket事件失败:', err.message);
        console.warn('⚠️ 错误详情:', err.stack);
      }
    };
    
    // 注册事件监听器
    if (aiClient.on) {
      aiClient.on('event', handleAgentEvent);
      console.log('✅ WebSocket事件监听器已注册');
      
      // 15秒后自动取消监听（网关响应慢）
      setTimeout(() => {
        if (aiClient.off) {
          aiClient.off('event', handleAgentEvent);
          console.log(`⏹️ WebSocket事件监听器已取消（共收到 ${eventCount} 个事件）`);
        }
      }, 15000);
    } else {
      console.warn('⚠️ aiClient.on方法不可用，无法监听WebSocket事件');
    }
    
    let stream;
    try {
      // ⚡ 使用ClawX格式：thinking="high" + 正确会话key
      stream = aiClient.chat(content, {
        sessionKey: clawxSessionKey,
        agentId: 'main',
        thinking: 'high'
      });
      console.log('✅ SDK chat 调用成功 (模仿ClawX格式)');
    } catch (sdkError) {
      console.error('❌ SDK chat 调用失败:', sdkError.message);
      // 发送错误事件
      if (mainWindow) {
        mainWindow.webContents.send('ai-stream-event', {
          messageId,
          type: 'error',
          data: { 
            error: sdkError.message,
            message: 'AI服务调用失败'
          },
          timestamp: Date.now()
        });
      }
      return '';
    }
    
    let accumulatedText = '';
    let hasToolEvents = false;
    
    // 处理流式块
    let chunkCount = 0;
    for await (const chunk of stream) {
      if (!mainWindow) {
        console.warn('⚠️ 主窗口已关闭，停止流式处理');
        break;
      }
      
      chunkCount++;
      
      // 🔍 详细调试：检查chunk的完整结构
      console.log(`\n📦 Chunk ${chunkCount} 原始格式:`);
      console.log('  - chunk.type:', chunk.type);
      console.log('  - chunk.text 长度:', chunk.text?.length || 0);
      console.log('  - chunk.text 前200字符:', chunk.text ? chunk.text.substring(0, 200) + (chunk.text.length > 200 ? '...' : '') : 'null');
      console.log('  - 是否JSON数组:', chunk.text && chunk.text.trim().startsWith('[') ? '是' : '否');
      console.log('  - 是否有reasoning字段:', !!chunk.reasoning);
      console.log('  - 是否有thinking字段:', !!chunk.thinking);
      console.log('  - 是否有content字段:', !!chunk.content);
      
      // 深度调试：检查chunk的完整结构
      const chunkDebug = {
        type: chunk.type,
        hasText: !!chunk.text,
        textLength: chunk.text?.length || 0,
        textPreview: chunk.text ? chunk.text.substring(0, 100) + (chunk.text.length > 100 ? '...' : '') : 'none',
        // 检查是否是JSON数组（ClawX的消息结构）
        isJSON: false,
        parsedContent: null
      };
      
      // 尝试解析为JSON，检查是否是ContentBlock[]结构
      if (chunk.text && chunk.text.trim().startsWith('[')) {
        try {
          const parsed = JSON.parse(chunk.text);
          chunkDebug.isJSON = true;
          chunkDebug.parsedContent = parsed;
          console.log(`📦 收到chunk ${chunkCount} (JSON数组):`, {
            type: chunk.type,
            parsedType: Array.isArray(parsed) ? 'array' : typeof parsed,
            arrayLength: Array.isArray(parsed) ? parsed.length : 0,
            firstElement: Array.isArray(parsed) && parsed[0] ? {
              type: parsed[0].type,
              hasThinking: parsed[0].type === 'thinking',
              thinkingPreview: parsed[0].thinking ? parsed[0].thinking.substring(0, 50) + (parsed[0].thinking.length > 50 ? '...' : '') : null,
              textPreview: parsed[0].text ? parsed[0].text.substring(0, 50) + (parsed[0].text.length > 50 ? '...' : '') : null
            } : null
          });
        } catch (e) {
          // 不是有效JSON
        }
      }
      
      if (!chunkDebug.isJSON) {
        console.log(`📦 收到chunk ${chunkCount}:`, chunkDebug);
      }
      
      const eventData = {
        messageId,
        timestamp: Date.now()
      };
      
      switch (chunk.type) {
        case 'thinking':
          console.log(`🎯 直接收到thinking类型chunk:`);
          console.log('  - chunk.text:', chunk.text ? chunk.text.substring(0, 200) + (chunk.text.length > 200 ? '...' : '') : '空');
          console.log('  - chunk.reasoning:', chunk.reasoning ? chunk.reasoning.substring(0, 200) + (chunk.reasoning.length > 200 ? '...' : '') : '空');
          console.log('  - chunk.thinking:', chunk.thinking ? chunk.thinking.substring(0, 200) + (chunk.thinking.length > 200 ? '...' : '') : '空');
          
          // 发送详细思考过程事件
          if (mainWindow) {
            const thinkingContent = chunk.thinking || chunk.reasoning || chunk.text || '正在思考...';
            mainWindow.webContents.send('ai-stream-event', {
              ...eventData,
              type: 'thinking',
              data: { 
                text: thinkingContent,
                reasoning: thinkingContent,
                runId: messageId,
                step: chunk.step || 0,
                totalSteps: chunk.totalSteps || 1
              }
            });
            console.log(`🧠 发送thinking事件，内容长度: ${thinkingContent.length}`);
          }
          break;
          
        case 'text':
          console.log(`📝 处理text类型chunk，文本长度: ${chunk.text?.length || 0}`);
          
          // 首先检查chunk本身是否有thinking或reasoning字段（非JSON格式）
          if (chunk.thinking || chunk.reasoning) {
            console.log(`🎯 text类型chunk包含thinking/reasoning字段:`);
            console.log('  - chunk.thinking:', chunk.thinking ? chunk.thinking.substring(0, 200) + (chunk.thinking.length > 200 ? '...' : '') : '空');
            console.log('  - chunk.reasoning:', chunk.reasoning ? chunk.reasoning.substring(0, 200) + (chunk.reasoning.length > 200 ? '...' : '') : '空');
            
            if (mainWindow) {
              const thinkingContent = chunk.thinking || chunk.reasoning;
              mainWindow.webContents.send('ai-stream-event', {
                ...eventData,
                type: 'thinking',
                data: { 
                  text: thinkingContent,
                  reasoning: thinkingContent,
                  runId: messageId
                }
              });
              console.log(`🧠 发送thinking事件（从chunk字段），内容长度: ${thinkingContent.length}`);
            }
          }
          
          // 检查是否是JSON数组（ClawX的消息结构）
          if (chunk.text && chunk.text.trim().startsWith('[')) {
            console.log('🔍 尝试解析为JSON数组...');
            try {
              const contentBlocks = JSON.parse(chunk.text);
              console.log('✅ JSON解析成功，类型:', Array.isArray(contentBlocks) ? 'array' : typeof contentBlocks);
              
              if (Array.isArray(contentBlocks)) {
                console.log('🔍 解析到ContentBlock数组，长度:', contentBlocks.length);
                
                // 详细记录每个block的信息
                contentBlocks.forEach((block, index) => {
                  console.log(`  [${index}] type: ${block.type}, ` + 
                    `thinking长度: ${block.thinking?.length || 0}, ` +
                    `text长度: ${block.text?.length || 0}`);
                });
                
                // 处理每个内容块
                for (const block of contentBlocks) {
                  if (block.type === 'thinking' && block.thinking) {
                    // 发送thinking事件
                    console.log(`🧠 从ContentBlock提取thinking [${block.type}]:`, 
                      block.thinking.substring(0, 150) + (block.thinking.length > 150 ? '...' : ''));
                    
                    if (mainWindow) {
                      mainWindow.webContents.send('ai-stream-event', {
                        ...eventData,
                        type: 'thinking',
                        data: { 
                          text: block.thinking,
                          reasoning: block.thinking,
                          runId: messageId
                        }
                      });
                      console.log(`✅ 已发送thinking事件，内容长度: ${block.thinking.length}`);
                    }
                  }
                  
                  if (block.type === 'text' && block.text) {
                    // 累积文本
                    accumulatedText += block.text;
                    
                    // 发送文本事件
                    mainWindow.webContents.send('ai-stream-event', {
                      ...eventData,
                      type: 'text_chunk',
                      data: { 
                        text: block.text, 
                        accumulated: accumulatedText,
                        isIncremental: true 
                      }
                    });
                  }
                }
                break;
              }
            } catch (e) {
              console.warn('⚠️ 解析ContentBlock失败，回退到纯文本:', e.message);
            }
          }
          
          // 回退到纯文本处理
          accumulatedText += chunk.text;
          
          // 发送增量文本事件（可选，为了实时显示）
          mainWindow.webContents.send('ai-stream-event', {
            ...eventData,
            type: 'text_chunk',
            data: { 
              text: chunk.text, 
              accumulated: accumulatedText,
              isIncremental: true 
            }
          });
          break;
          
        case 'tool_use':
          hasToolEvents = true;
          // 发送 tool_call 事件
          mainWindow.webContents.send('ai-stream-event', {
            ...eventData,
            type: 'tool_call',
            data: {
              tool_name: chunk.name || 'unknown',
              args: chunk.parameters || {},
              runId: messageId
            }
          });
          break;
          
        case 'tool_result':
          hasToolEvents = true;
          // 发送 tool_result 事件
          mainWindow.webContents.send('ai-stream-event', {
            ...eventData,
            type: 'tool_result',
            data: {
              tool_name: chunk.name || 'unknown',
              result: chunk.text || chunk.result,
              runId: messageId
            }
          });
          break;
          
        case 'done':
          // 发送完成事件
          mainWindow.webContents.send('ai-stream-event', {
            ...eventData,
            type: 'done',
            data: {
              finalText: accumulatedText,
              hasToolEvents,
              messageId
            }
          });
          break;
          
        case 'error':
          // 处理错误块，通常是参数无效
          console.error('❌ 收到错误块:', {
            error: chunk.text,
            thinkingMode: thinkingMode,
            chunkCount: chunkCount
          });
          
          // 发送错误事件到前端
          if (mainWindow) {
            mainWindow.webContents.send('ai-stream-event', {
              ...eventData,
              type: 'error',
              data: { 
                error: chunk.text || '未知错误',
                thinkingMode: thinkingMode,
                message: 'AI处理过程中出现错误'
              }
            });
          }
          break;
          
        default:
          console.log('📦 未知块类型:', chunk.type);
      }
    }
    
    console.log('🏁 流式处理完成，累计文本长度:', accumulatedText.length);
    
    // 返回最终文本（用于兼容性）
    return accumulatedText;
    
  } catch (error) {
    console.error('❌ AI 流式消息处理失败:', error);
    
    // 检查是否是RPC timeout错误
    const isRPCTimeout = error.message.includes('RPC timeout') || error.message.includes('chat.history');
    
    if (isRPCTimeout) {
      console.warn('⚠️ 检测到RPC timeout错误，尝试重新初始化AI客户端...');
      
      // 尝试重新初始化AI客户端
      try {
        await initAIClient();
        console.log('🔄 AI客户端重新初始化完成');
      } catch (reinitError) {
        console.error('❌ AI客户端重新初始化失败:', reinitError.message);
      }
    }
    
    // 发送错误事件
    if (mainWindow) {
      mainWindow.webContents.send('ai-stream-event', {
        messageId,
        type: 'error',
        data: { 
          error: error.message,
          message: '流式处理失败',
          isRPCTimeout,
          timestamp: Date.now()
        },
        timestamp: Date.now()
      });
    }
    
    // 对于RPC timeout错误，不抛出异常，而是返回空字符串
    if (isRPCTimeout) {
      console.log('🔄 RPC timeout错误已处理，返回空响应');
      return '';
    }
    
    throw error;
  }
});

process.on('uncaughtException', (error) => console.error('未捕获的异常:', error));
process.on('unhandledRejection', (reason) => console.error('未处理的Promise拒绝:', reason));