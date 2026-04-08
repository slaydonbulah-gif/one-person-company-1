export interface OpenClawMessage {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: number;
}

export interface OpenClawSession {
  id: string;
  created_at: number;
  last_active: number;
  metadata?: Record<string, any>;
}

const OPENCLAW_BASE_URL = 'http://127.0.0.1:18789';
const WS_BASE_URL = 'ws://127.0.0.1:18789';
const SESSION_ID = 'agent:main:main'; // 使用主代理会话ID
const AUTH_TOKEN = 'clawx-44eabb15036abeea5a48af9c2bfe9b80'; // 网关认证令牌

type OpenClawEventType = 'thinking' | 'tool_call' | 'tool_result' | 'message' | 'error';

interface OpenClawEvent {
  type: OpenClawEventType;
  data: any;
  timestamp: number;
}

type EventCallback = (event: OpenClawEvent) => void;

class OpenClawAPI {
  private isConnected: boolean = false;
  private sessionId: string = '';
  private ws: WebSocket | null = null;
  private eventCallbacks: Map<OpenClawEventType, EventCallback[]> = new Map();
  private reconnectAttempts: number = 0;
  private maxReconnectAttempts: number = 5;
  private reconnectTimeout: NodeJS.Timeout | null = null;

  // 连接OpenClaw网关（支持WebSocket和HTTP）
  async connect(): Promise<void> {
    if (this.isConnected && this.ws?.readyState === WebSocket.OPEN) {
      return;
    }

    try {
      // 先检查网关是否在线
      const response = await fetch(`${OPENCLAW_BASE_URL}/overview`, {
        method: 'HEAD',
        timeout: 5000,
      });
      
      if (!response.ok) {
        throw new Error('OpenClaw网关未响应');
      }
      
      // 尝试WebSocket连接
      await this.connectWebSocket();
      
      this.isConnected = true;
      console.log('OpenClaw网关连接成功（WebSocket）');
    } catch (error) {
      console.error('连接到OpenClaw网关失败:', error);
      // WebSocket失败时，回退到HTTP模式
      this.isConnected = true; // 标记为已连接（HTTP模式）
      console.log('回退到HTTP模式');
    }
  }

  // 连接WebSocket - 实现完整握手流程
  private async connectWebSocket(): Promise<void> {
    return new Promise((resolve, reject) => {
      if (this.ws) {
        this.ws.close();
        this.ws = null;
      }

      const wsUrl = `${WS_BASE_URL}/ws`;
      this.ws = new WebSocket(wsUrl);
      
      // 用于存储挑战信息
      let challengeNonce: string | null = null;
      let challengeTs: number | null = null;
      
      // 生成设备ID（浏览器环境中使用固定值）
      const deviceId = 'one-person-company-browser-' + (localStorage.getItem('deviceId') || Math.random().toString(36).substr(2, 9));
      localStorage.setItem('deviceId', deviceId);
      
      this.ws.onopen = () => {
        console.log('WebSocket连接已建立，等待挑战...');
        // 不立即发送connect请求，等待connect.challenge事件
      };

      this.ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          console.log('收到WebSocket消息:', data);
          
          // 处理connect.challenge事件
          if (data.type === 'event' && data.event === 'connect.challenge') {
            console.log('收到连接挑战:', data.payload);
            challengeNonce = data.payload.nonce;
            challengeTs = data.payload.ts;
            
            // 发送connect请求（简化版，不进行签名）
            const connectRequest = {
              type: 'req',
              id: 'connect-1',
              method: 'connect',
              params: {
                minProtocol: 3,
                maxProtocol: 3,
                client: {
                  id: 'one-person-company-app',
                  displayName: '一人公司平台',
                  version: '0.5.0',
                  platform: 'web',
                  mode: 'operator'
                },
                role: 'operator',
                scopes: ['operator.read', 'operator.write', 'operator.admin'],
                caps: [],
                auth: {
                  token: AUTH_TOKEN
                },
                locale: 'zh-CN',
                userAgent: 'one-person-company-web/0.5.0',
                device: {
                  id: deviceId,
                  nonce: challengeNonce,
                  // 浏览器环境无法进行加密签名，发送空签名
                  signature: '',
                  signedAt: Date.now()
                }
              }
            };
            
            console.log('发送connect请求:', connectRequest);
            this.ws?.send(JSON.stringify(connectRequest));
          }
          
          // 处理connect响应
          else if ((data.type === 'res' || data.type === 'resp') && data.id === 'connect-1') {
            if (data.ok === true) {
              console.log('握手成功:', data);
              this.isConnected = true;
              
              // 检查授权范围
              const auth = data.payload?.auth || data.result?.auth;
              const grantedScopes = auth?.scopes || [];
              console.log('被授予的权限:', grantedScopes);
              
              // 如果权限不完整，可能需要设备配对
              if (!grantedScopes.includes('operator.read')) {
                console.warn('权限不完整，可能需要设备配对');
              }
              
              resolve();
            } else {
              console.error('握手失败:', data);
              reject(new Error(`握手失败: ${data.error?.message || '未知错误'}`));
            }
          }
          
          // 处理其他事件（thinking、tool_call等）
          else if (data.type === 'event' && data.event === 'agent') {
            this.handleAgentEvent(data.payload);
          }
          
        } catch (error) {
          console.error('解析WebSocket消息失败:', error, event.data);
        }
      };

      this.ws.onerror = (error) => {
        console.error('WebSocket错误:', error);
        reject(new Error('WebSocket连接失败'));
      };

      this.ws.onclose = () => {
        console.log('WebSocket连接关闭');
        this.ws = null;
        this.isConnected = false;
      };
      
      // 设置超时
      setTimeout(() => {
        if (!this.isConnected) {
          reject(new Error('WebSocket连接超时'));
        }
      }, 10000);
    });
  }
  
  // 处理Agent事件
  private handleAgentEvent(payload: any): void {
    console.log('收到Agent事件:', payload);
    
    const stream = payload.stream;
    const data = payload.data;
    
    switch (stream) {
      case 'assistant':
        // thinking事件
        if (data?.text) {
          this.emitEvent('thinking', {
            text: data.text,
            runId: payload.runId
          });
        }
        break;
        
      case 'tool':
        // tool_call 或 tool_result
        if (data?.tool && data?.parameters) {
          // tool_call
          this.emitEvent('tool_call', {
            tool_name: data.tool,
            args: data.parameters,
            runId: payload.runId
          });
        } else if (data?.tool && data?.result) {
          // tool_result
          this.emitEvent('tool_result', {
            tool_name: data.tool,
            result: data.result,
            runId: payload.runId
          });
        }
        break;
        
      case 'lifecycle':
        // 生命周期事件
        console.log('生命周期事件:', payload.phase);
        break;
    }
  }

  // 事件发射器方法
  private emitEvent(type: OpenClawEventType, data: any): void {
    const callbacks = this.eventCallbacks.get(type) || [];
    const event: OpenClawEvent = {
      type,
      data,
      timestamp: Date.now(),
    };
    callbacks.forEach(callback => callback(event));
  }

  // 注册事件监听器
  on(type: OpenClawEventType, callback: EventCallback): void {
    if (!this.eventCallbacks.has(type)) {
      this.eventCallbacks.set(type, []);
    }
    this.eventCallbacks.get(type)!.push(callback);
  }

  // 移除事件监听器
  off(type: OpenClawEventType, callback: EventCallback): void {
    const callbacks = this.eventCallbacks.get(type) || [];
    const index = callbacks.indexOf(callback);
    if (index > -1) {
      callbacks.splice(index, 1);
    }
  }

  // 断开连接（HTTP不需要断开）
  disconnect(): void {
    this.isConnected = false;
    console.log('OpenClaw网关已断开（HTTP）');
  }



  // 发送消息 - 使用HTTP OpenAI兼容端点
  async sendMessage(content: string, history?: OpenClawMessage[], options?: { signal?: AbortSignal, memoryDepth?: number }): Promise<OpenClawMessage> {
    if (!this.isConnected) {
      await this.connect();
    }

    try {
      const messageId = `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      
      // 根据用户反馈：OpenClaw网关自带上下文管理，只发送当前消息
      // 网关会根据会话ID (SESSION_ID) 自动维护上下文记忆
      const openaiMessages: Array<{role: 'user' | 'assistant' | 'system', content: string}> = [];
      
      // 添加系统提示（可选，提供基础身份信息）
      openaiMessages.push({
        role: 'system',
        content: `你是总指挥·贾维斯，闲鱼AI团队总指挥。当前在协助哈利开发一人公司平台v0.5。回复要简洁高效，注重成本优化。今天是${new Date().toLocaleDateString('zh-CN')}。`
      });
      
      // 只发送当前消息，不发送历史消息
      // OpenClaw网关会根据会话ID自动处理上下文
      openaiMessages.push({ role: 'user', content });
      
      console.log('发送HTTP OpenAI请求（精简模式）:', { 
        content,
        sessionKey: SESSION_ID,
        // 历史条数仅用于调试，不再发送
        historyLength: history?.length || 0
      });
      
      const fetchOptions: RequestInit = {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${AUTH_TOKEN}`,
          'x-openclaw-agent-id': 'main',
          // 添加会话标识，帮助网关识别同一会话
          'x-openclaw-session-key': SESSION_ID,
        },
        body: JSON.stringify({
          model: 'openclaw',
          messages: openaiMessages,
          stream: false,
          // 添加用户标识，帮助网关维持会话稳定性
          user: 'one-person-company-app',
        }),
      };
      
      // 如果外部有signal，添加到fetch选项
      if (options?.signal) {
        fetchOptions.signal = options.signal;
      }
      
      const response = await fetch(`${OPENCLAW_BASE_URL}/v1/chat/completions`, fetchOptions);

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`HTTP请求失败: ${response.status} ${errorText}`);
      }

      const data = await response.json();
      console.log('收到HTTP OpenAI响应:', data);
      
      const reply = data.choices[0]?.message?.content || '抱歉，我没有得到有效回复。';
      
      const message: OpenClawMessage = {
        id: messageId,
        content: reply,
        role: 'assistant',
        timestamp: Date.now(),
      };
      
      return message;
      
    } catch (error) {
      console.error('发送消息失败:', error);
      if (error.name === 'AbortError') {
        throw new Error('请求被取消，可能是页面切换或手动取消');
      }
      throw error;
    }
  }

  // 获取历史消息 - HTTP端点不支持历史查询，返回空数组
  async getHistory(): Promise<OpenClawMessage[]> {
    console.log('HTTP端点不支持历史消息查询，返回空数组');
    return [];
  }

  // 清空会话 - HTTP端点不支持，跳过
  async clearSession(): Promise<void> {
    console.log('HTTP端点不支持清空会话操作，跳过');
  }

  // 获取系统健康状态 - HTTP实现
  async getSystemHealth(): Promise<any> {
    try {
      const response = await fetch(`${OPENCLAW_BASE_URL}/overview`, {
        method: 'GET',
      });

      if (!response.ok) {
        throw new Error(`获取系统健康状态失败: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.warn('获取系统健康状态失败:', error);
      return null;
    }
  }

  // 获取会话列表 - HTTP实现
  async getSessions(): Promise<any[]> {
    try {
      // 尝试使用/tools/invoke端点
      const response = await fetch(`${OPENCLAW_BASE_URL}/tools/invoke`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${AUTH_TOKEN}`,
        },
        body: JSON.stringify({
          tool: 'sessions_list',
          action: 'json',
          args: {},
        }),
      });

      if (!response.ok) {
        console.warn('通过/tools/invoke获取会话列表失败:', response.status);
        return [];
      }

      const data = await response.json();
      return data.result?.sessions || [];
    } catch (error) {
      console.warn('获取会话列表失败:', error);
      return [];
    }
  }

  // 获取代理列表 - HTTP实现
  async getAgents(): Promise<any[]> {
    try {
      const response = await fetch(`${OPENCLAW_BASE_URL}/overview`, {
        method: 'GET',
      });

      if (!response.ok) {
        throw new Error(`获取代理列表失败: ${response.status}`);
      }

      const data = await response.json();
      return data.agents || [];
    } catch (error) {
      console.warn('获取代理列表失败:', error);
      return [];
    }
  }

  // 检查连接状态
  isConnectedState(): boolean {
    return this.isConnected;
  }
}

export { OpenClawAPI };

export const openclawAPI = new OpenClawAPI();

// 导出默认实例
export default openclawAPI;