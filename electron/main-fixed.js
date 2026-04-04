import { app, BrowserWindow, shell, ipcMain, Menu } from 'electron';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs/promises';
import OpenClawManager from './openclaw-manager.js';
import { OpenClawClient } from 'openclaw-node';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const isDev = !app.isPackaged;
let mainWindow = null;
let openClawManager = null;
let aiClient = null;

async function initAIClient() {
  try {
    // 连接到外部gateway（端口18789），而不是内嵌gateway（18790）
    aiClient = new OpenClawClient({ 
      url: 'ws://127.0.0.1:18789',
      token: 'clawx-44eabb15036abeea5a48af9c2bfe9b80',
      autoReconnect: true,
      maxReconnectAttempts: 5
    });
    await aiClient.connect();
    console.log('✅ AI 客户端已连接到外部gateway (18789)');
  } catch (err) {
    console.error('❌ AI 客户端连接失败:', err);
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

// 新增：AI 消息处理（简单模拟回复）
ipcMain.handle('send-ai-message', async (event, userMessage) => {
  console.log('📨 收到前端消息:', userMessage);
  
  try {
    // 简单模拟AI回复 - 避免与OpenClaw冲突
    console.log('🔄 生成模拟回复...');
    
    // 简单的回复逻辑
    const responses = {
      '你好': '你好！我是贾维斯，你的AI团队总指挥。今天是2026年4月4日，有什么我可以协助你的吗？',
      'hello': 'Hello! I am Jarvis, your AI team commander. How can I assist you today?',
      '测试': '测试收到！AI系统工作正常。',
      '今天天气': '今天是2026年4月4日，天气晴朗，温度适宜。',
      '你是谁': '我是贾维斯，你的AI助手，专门帮助你管理一人公司项目。',
      '帮助': '我可以帮你：1. 管理任务 2. 安排日程 3. 分析数据 4. 自动化工作流',
      '谢谢': '不客气！随时为你服务。'
    };
    
    // 查找匹配的回复
    for (const [key, reply] of Object.entries(responses)) {
      if (userMessage.includes(key)) {
        console.log('✅ 找到匹配回复:', reply);
        return reply;
      }
    }
    
    // 默认回复
    const defaultReply = `已收到你的消息："${userMessage}"。AI系统正在处理中...（模拟回复模式）`;
    console.log('📝 默认回复:', defaultReply);
    
    return defaultReply;
    
  } catch (error) {
    console.error('❌ AI 消息处理失败:', error);
    return `抱歉，处理消息时出错: ${error.message}`;
  }
});

process.on('uncaughtException', (error) => console.error('未捕获的异常:', error));
process.on('unhandledRejection', (reason) => console.error('未处理的Promise拒绝:', reason));