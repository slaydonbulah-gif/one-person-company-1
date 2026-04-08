import { openclawAPIIPC, type OpenClawMessage } from './openclaw-api-ipc';

type OpenClawEventType = 'thinking' | 'tool_call' | 'tool_result' | 'text_chunk' | 'done' | 'error';

interface StreamEvent {
  messageId: string;
  type: OpenClawEventType;
  data: any;
  timestamp: number;
}

type StreamEventCallback = (event: StreamEvent) => void;

// 检查是否在 Electron 环境中
const isElectron = typeof window !== 'undefined' && 'electronAPI' in window;

class OpenClawAPIStream {
  private isConnected: boolean = false;
  private eventCallbacks: Map<string, StreamEventCallback[]> = new Map();
  private activeStreams: Set<string> = new Set();
  private globalEventListenerSetup: boolean = false;
  
  // 连接OpenClaw网关（通过主进程）
  async connect(): Promise<void> {
    if (this.isConnected) {
      return;
    }

    if (!isElectron) {
      console.error('❌ 不在 Electron 环境中，无法使用流式 IPC');
      throw new Error('此服务需要在 Electron 环境中运行');
    }

    // 设置全局事件监听器
    this.setupGlobalEventListener();
    
    this.isConnected = true;
    console.log('✅ OpenClaw 流式服务已就绪');
  }

  // 设置全局事件监听器（确保只设置一次）
  private setupGlobalEventListener(): void {
    if (!isElectron) return;
    
    // 避免重复设置
    if (this.globalEventListenerSetup) {
      console.log('🔁 全局事件监听器已设置，跳过');
      return;
    }
    
    const electronAPI = (window as any).electronAPI;
    if (!electronAPI.onAIStreamEvent) {
      console.warn('⚠️ electronAPI.onAIStreamEvent 不可用，将使用同步 API 模拟流式事件');
      console.warn('💡 如需完整的流式事件支持，请重启 Electron 应用');
      return;
    }
    
    electronAPI.onAIStreamEvent((event: StreamEvent) => {
      console.log('📥 收到流式事件:', event.type, event.messageId);
      
      // 分发事件（emitEvent内部已经同时发送给特定ID和全局监听器）
      this.emitEvent(event.messageId, event);
    });
    
    this.globalEventListenerSetup = true;
    console.log('✅ 全局事件监听器设置完成');
  }

  // 发送消息 - 流式版本
  async sendMessageStream(
    messageId: string, 
    content: string, 
    options?: { 
      signal?: AbortSignal, 
      onEvent?: (event: StreamEvent) => void,
      sessionKey?: string
    }
  ): Promise<string> {
    if (!this.isConnected) {
      await this.connect();
    }

    if (!isElectron) {
      throw new Error('不在 Electron 环境中，无法发送流式消息');
    }

    const electronAPI = (window as any).electronAPI;
    
    // 检查流式 API 是否可用
    if (!electronAPI.sendAIMessageStream) {
      console.warn('⚠️ 流式 API 不可用，尝试使用同步 API 模拟');
      
      // 回退到同步 API 模拟流式
      return this.fallbackToSyncAPI(messageId, content, options);
    }

    // 注册事件监听器（如果提供）
    if (options?.onEvent) {
      this.on(messageId, options.onEvent);
    }

    // 标记为活跃流
    this.activeStreams.add(messageId);
    
    try {
      console.log('🚀 发送流式消息:', messageId, content.substring(0, 50) + (content.length > 50 ? '...' : ''));
      
      // 通过 IPC 调用主进程的流式处理
      const finalText = await electronAPI.sendAIMessageStream(
        messageId, 
        content, 
        options?.sessionKey || 'one-person-company-session'
      );
      
      console.log('✅ 流式处理完成，最终文本长度:', finalText.length);
      return finalText;
      
    } catch (error) {
      console.error('❌ 流式消息发送失败:', error);
      throw error;
    } finally {
      // 清理：移除特定消息ID的监听器
      this.activeStreams.delete(messageId);
      if (options?.onEvent) {
        this.off(messageId, options.onEvent);
      }
    }
  }

  // 同步 API 回退 - 模拟流式事件
  private async fallbackToSyncAPI(
    messageId: string, 
    content: string, 
    options?: { 
      signal?: AbortSignal, 
      onEvent?: (event: StreamEvent) => void,
      sessionKey?: string
    }
  ): Promise<string> {
    console.warn('🔄 使用同步 API 模拟流式处理（流式 API 不可用）:', messageId);
    console.warn('💡 提示: 流式事件显示需要重启 Electron 应用以加载最新的 preload.js');
    console.warn('   请关闭当前应用，然后重新运行: npm run dev:electron');
    console.warn('   或者按 Ctrl+R 刷新页面后重试（可能无效）');
    
    const electronAPI = (window as any).electronAPI;
    
    if (!electronAPI.sendAIMessage) {
      const errorMsg = '同步 AI 消息 API 也不可用。请确保：\n' +
        '1. Electron 主进程正在运行\n' +
        '2. 主进程已注册 send-ai-message IPC 处理器\n' +
        '3. 重启 Electron 应用: npm run dev:electron';
      console.error('❌', errorMsg);
      throw new Error(errorMsg);
    }
    
    // 模拟 thinking 事件
    if (options?.onEvent) {
      options.onEvent({
        messageId,
        type: 'thinking',
        data: { text: '正在思考...', runId: messageId },
        timestamp: Date.now()
      });
      
      // 延迟一下，让用户看到thinking状态
      await new Promise(resolve => setTimeout(resolve, 500));
    }
    
    // 调用同步 API
    const response = await electronAPI.sendAIMessage(content);
    
    // 模拟文本块事件（分批发送，模拟流式效果）
    if (options?.onEvent && response) {
      const chunkSize = 20; // 每块大约20字符
      for (let i = 0; i < response.length; i += chunkSize) {
        const chunk = response.substring(i, Math.min(i + chunkSize, response.length));
        
        options.onEvent({
          messageId,
          type: 'text_chunk',
          data: { 
            text: chunk, 
            accumulated: response.substring(0, i + chunkSize),
            isIncremental: true 
          },
          timestamp: Date.now()
        });
        
        // 小延迟，模拟流式效果
        await new Promise(resolve => setTimeout(resolve, 50));
      }
      
      // 模拟完成事件
      options.onEvent({
        messageId,
        type: 'done',
        data: {
          finalText: response,
          hasToolEvents: false,
          messageId
        },
        timestamp: Date.now()
      });
    }
    
    console.log('✅ 同步 API 模拟完成，文本长度:', response.length);
    return response;
  }

  // 发送消息 - 兼容旧接口（非流式）
  async sendMessage(content: string, history?: OpenClawMessage[], options?: { signal?: AbortSignal, memoryDepth?: number }): Promise<OpenClawMessage> {
    const messageId = `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    try {
      // 使用流式处理，但只等待最终结果
      const finalText = await this.sendMessageStream(messageId, content, {
        signal: options?.signal,
        sessionKey: 'one-person-company-session'
      });
      
      const message: OpenClawMessage = {
        id: messageId,
        content: finalText,
        role: 'assistant',
        timestamp: Date.now(),
      };
      
      return message;
      
    } catch (error) {
      console.error('❌ 发送消息失败，尝试回退到同步API:', error);
      
      // 回退到同步API
      if (isElectron && (window as any).electronAPI.sendAIMessage) {
        const response = await (window as any).electronAPI.sendAIMessage(content);
        
        const message: OpenClawMessage = {
          id: messageId,
          content: response,
          role: 'assistant',
          timestamp: Date.now(),
        };
        
        return message;
      }
      
      // 最后回退到HTTP
      return openclawAPIIPC.sendMessage(content, history, options);
    }
  }

  // 事件发射器方法
  private emitEvent(messageId: string, event: StreamEvent): void {
    // 只发送给特定消息ID的监听器
    const specificCallbacks = this.eventCallbacks.get(messageId) || [];
    specificCallbacks.forEach(callback => callback(event));
    
    // 不发送给全局监听器，避免重复事件
    // 如果需要全局监听，可以显式注册 '*'
    // const globalCallbacks = this.eventCallbacks.get('*') || [];
    // globalCallbacks.forEach(callback => callback(event));
  }

  // 注册事件监听器
  on(messageId: string, callback: StreamEventCallback): void {
    if (!this.eventCallbacks.has(messageId)) {
      this.eventCallbacks.set(messageId, []);
    }
    this.eventCallbacks.get(messageId)!.push(callback);
  }

  // 移除事件监听器
  off(messageId: string, callback: StreamEventCallback): void {
    const callbacks = this.eventCallbacks.get(messageId) || [];
    const index = callbacks.indexOf(callback);
    if (index > -1) {
      callbacks.splice(index, 1);
    }
  }

  // 断开连接
  disconnect(): void {
    this.isConnected = false;
    this.eventCallbacks.clear();
    this.activeStreams.clear();
    console.log('OpenClaw 流式服务已断开');
  }

  // 获取历史消息 - 暂不支持
  async getHistory(): Promise<OpenClawMessage[]> {
    console.log('流式服务暂不支持历史消息查询');
    return [];
  }

  // 清空会话
  async clearSession(): Promise<void> {
    console.log('流式服务暂不支持清空会话操作');
  }

  // 获取系统健康状态 - 使用IPC版本
  async getSystemHealth(): Promise<any> {
    return openclawAPIIPC.getSystemHealth();
  }

  // 检查连接状态
  isConnectedState(): boolean {
    return this.isConnected;
  }
}

// 导出单例实例
export const openclawAPIStream = new OpenClawAPIStream();

// 导出默认实例（用于逐步替换）
export default openclawAPIStream;