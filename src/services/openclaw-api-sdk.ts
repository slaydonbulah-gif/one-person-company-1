import { OpenClawClient } from 'openclaw-node';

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

class OpenClawAPISDK {
  private isConnected: boolean = false;
  private sessionId: string = '';
  private client: OpenClawClient | null = null;
  private eventCallbacks: Map<OpenClawEventType, EventCallback[]> = new Map();
  private reconnectAttempts: number = 0;
  private maxReconnectAttempts: number = 3;
  
  // SDK配置
  private sdkConfig = {
    url: WS_BASE_URL,
    token: AUTH_TOKEN,
    autoReconnect: true,
    maxReconnectAttempts: 3,
    client: {
      id: 'one-person-company-app',
      displayName: '一人公司平台',
      version: '0.5.0',
      platform: 'web',
      mode: 'operator' as const
    }
  };

  // 连接OpenClaw网关
  async connect(): Promise<void> {
    if (this.isConnected && this.client?.connected) {
      return;
    }

    try {
      console.log('正在通过SDK连接到OpenClaw网关...');
      
      // 创建SDK客户端
      this.client = new OpenClawClient(this.sdkConfig);
      
      // 设置事件监听器
      this.client.on('connect', () => {
        console.log('SDK: WebSocket连接已建立');
      });
      
      this.client.on('close', () => {
        console.log('SDK: WebSocket连接关闭');
        this.isConnected = false;
      });
      
      this.client.on('error', (error) => {
        console.error('SDK: WebSocket错误:', error);
        this.emitEvent('error', { message: error.message, error });
      });
      
      // 连接到网关
      await this.client.connect();
      
      this.isConnected = true;
      console.log('OpenClaw网关连接成功（SDK WebSocket）');
      
    } catch (error) {
      console.error('通过SDK连接到OpenClaw网关失败:', error);
      // SDK失败时，回退到HTTP模式
      this.isConnected = true; // 标记为已连接（HTTP模式）
      console.log('回退到HTTP模式');
    }
  }

  // 发送消息 - 使用SDK流式接口
  async sendMessage(content: string, history?: OpenClawMessage[], options?: { signal?: AbortSignal, memoryDepth?: number }): Promise<OpenClawMessage> {
    if (!this.isConnected) {
      await this.connect();
    }

    const messageId = `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    // 如果SDK客户端不可用或连接失败，回退到HTTP
    if (!this.client || !this.client.connected) {
      console.log('SDK客户端不可用，使用HTTP回退');
      return this.sendMessageHTTP(content, messageId, options);
    }

    try {
      console.log('通过SDK发送消息:', content);
      
      // 发送thinking事件
      this.emitEvent('thinking', {
        text: '正在思考...',
        runId: messageId
      });
      
      let fullResponse = '';
      const stream = this.client.chat(content, {
        sessionKey: SESSION_ID,
        agentId: 'main'
      });
      
      // 处理流式响应
      for await (const chunk of stream) {
        switch (chunk.type) {
          case 'text':
            // 文本块 - 添加到完整响应
            fullResponse += chunk.text;
            // 可以发送增量更新，但为了简单，我们只收集完整响应
            break;
            
          case 'tool_use':
            // 工具调用
            this.emitEvent('tool_call', {
              tool_name: chunk.name || 'unknown',
              args: chunk.parameters || {},
              runId: messageId
            });
            break;
            
          case 'tool_result':
            // 工具结果
            this.emitEvent('tool_result', {
              tool_name: chunk.name || 'unknown',
              result: chunk.text || chunk.result,
              runId: messageId
            });
            break;
            
          case 'done':
            // 完成事件
            console.log('SDK: 流式响应完成');
            break;
        }
        
        // 检查是否被取消
        if (options?.signal?.aborted) {
          console.log('消息发送被取消');
          throw new Error('请求被取消');
        }
      }
      
      // 创建最终消息
      const message: OpenClawMessage = {
        id: messageId,
        content: fullResponse,
        role: 'assistant',
        timestamp: Date.now(),
      };
      
      return message;
      
    } catch (error) {
      console.error('通过SDK发送消息失败:', error);
      
      // SDK失败时，回退到HTTP
      if (error.name === 'AbortError' || error.message.includes('取消')) {
        throw new Error('请求被取消');
      }
      
      console.log('SDK发送失败，尝试HTTP回退');
      return this.sendMessageHTTP(content, messageId, options);
    }
  }
  
  // HTTP回退实现
  private async sendMessageHTTP(content: string, messageId: string, options?: { signal?: AbortSignal }): Promise<OpenClawMessage> {
    try {
      const openaiMessages: Array<{role: 'user' | 'assistant' | 'system', content: string}> = [];
      
      // 添加系统提示
      openaiMessages.push({
        role: 'system',
        content: `你是总指挥·贾维斯，闲鱼AI团队总指挥。当前在协助哈利开发一人公司平台v0.5。回复要简洁高效，注重成本优化。今天是${new Date().toLocaleDateString('zh-CN')}。`
      });
      
      // 只发送当前消息
      openaiMessages.push({ role: 'user', content });
      
      console.log('发送HTTP OpenAI请求（回退模式）:', { 
        content,
        sessionKey: SESSION_ID,
      });
      
      const fetchOptions: RequestInit = {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${AUTH_TOKEN}`,
          'x-openclaw-agent-id': 'main',
          'x-openclaw-session-key': SESSION_ID,
        },
        body: JSON.stringify({
          model: 'openclaw',
          messages: openaiMessages,
          stream: false,
          user: 'one-person-company-app',
        }),
      };
      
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
      console.error('HTTP回退也失败:', error);
      if (error.name === 'AbortError') {
        throw new Error('请求被取消');
      }
      throw error;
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

  // 断开连接
  disconnect(): void {
    if (this.client) {
      this.client.disconnect().catch(() => {});
      this.client = null;
    }
    this.isConnected = false;
    console.log('OpenClaw网关已断开');
  }

  // 获取历史消息 - HTTP实现
  async getHistory(): Promise<OpenClawMessage[]> {
    console.log('HTTP端点不支持历史消息查询，返回空数组');
    return [];
  }

  // 清空会话
  async clearSession(): Promise<void> {
    console.log('SDK不支持清空会话操作，跳过');
  }

  // 获取系统健康状态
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

  // 检查连接状态
  isConnectedState(): boolean {
    return this.isConnected;
  }
}

export { OpenClawAPISDK };

export const openclawAPISDK = new OpenClawAPISDK();

// 导出默认实例
export default openclawAPISDK;