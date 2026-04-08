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

type OpenClawEventType = 'thinking' | 'tool_call' | 'tool_result' | 'message' | 'error';

interface OpenClawEvent {
  type: OpenClawEventType;
  data: any;
  timestamp: number;
}

type EventCallback = (event: OpenClawEvent) => void;

// 检查是否在 Electron 环境中
const isElectron = typeof window !== 'undefined' && 'electronAPI' in window;

class OpenClawAPI_IPC {
  private isConnected: boolean = false;
  private sessionId: string = 'agent:main:main';
  private eventCallbacks: Map<OpenClawEventType, EventCallback[]> = new Map();

  // 连接OpenClaw网关（通过主进程）
  async connect(): Promise<void> {
    if (this.isConnected) {
      return;
    }

    if (!isElectron) {
      console.error('❌ 不在 Electron 环境中，无法使用 IPC');
      throw new Error('此服务需要在 Electron 环境中运行');
    }

    // 在 Electron 中，连接由主进程处理
    // 我们只需要检查主进程是否已连接
    this.isConnected = true;
    console.log('✅ OpenClaw IPC 服务已就绪（通过主进程连接）');
  }

  // 发送消息 - 通过 IPC 调用主进程的 SDK
  async sendMessage(content: string, history?: OpenClawMessage[], options?: { signal?: AbortSignal, memoryDepth?: number }): Promise<OpenClawMessage> {
    if (!this.isConnected) {
      await this.connect();
    }

    if (!isElectron) {
      throw new Error('不在 Electron 环境中，无法发送消息');
    }

    const messageId = `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    try {
      // 发送 thinking 事件（模拟，实际应由流式响应提供）
      this.emitEvent('thinking', {
        text: '正在思考...',
        runId: messageId
      });
      
      console.log('📤 通过 IPC 发送消息:', content);
      
      // 通过 IPC 调用主进程
      const response = await (window as any).electronAPI.sendAIMessage(content);
      
      // 创建消息对象
      const message: OpenClawMessage = {
        id: messageId,
        content: response,
        role: 'assistant',
        timestamp: Date.now(),
      };
      
      return message;
      
    } catch (error) {
      console.error('❌ IPC 消息发送失败:', error);
      
      if (error.name === 'AbortError' || error.message.includes('取消')) {
        throw new Error('请求被取消');
      }
      
      // 返回错误消息
      const errorMessage: OpenClawMessage = {
        id: messageId,
        content: `抱歉，消息发送失败: ${error.message || '未知错误'}`,
        role: 'assistant',
        timestamp: Date.now(),
      };
      
      return errorMessage;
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
    this.isConnected = false;
    console.log('OpenClaw IPC 服务已断开');
  }

  // 获取历史消息 - 暂不支持
  async getHistory(): Promise<OpenClawMessage[]> {
    console.log('IPC 服务暂不支持历史消息查询');
    return [];
  }

  // 清空会话
  async clearSession(): Promise<void> {
    console.log('IPC 服务暂不支持清空会话操作');
  }

  // 获取系统健康状态 - 通过 HTTP 回退
  async getSystemHealth(): Promise<any> {
    try {
      const response = await fetch('http://127.0.0.1:18789/overview', {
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

// 导出单例实例
export const openclawAPIIPC = new OpenClawAPI_IPC();

// 导出默认实例（用于逐步替换）
export default openclawAPIIPC;