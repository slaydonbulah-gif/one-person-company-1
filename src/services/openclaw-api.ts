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
const SESSION_ID = 'agent:main:main'; // 使用主代理会话ID
const AUTH_TOKEN = 'clawx-44eabb15036abeea5a48af9c2bfe9b80'; // 网关认证令牌

class OpenClawAPI {
  private isConnected: boolean = false;
  private sessionId: string = '';

  // 连接OpenClaw网关（HTTP不需要真正连接，只需检查网关是否在线）
  async connect(): Promise<void> {
    if (this.isConnected) {
      return;
    }

    try {
      // 检查网关是否在线
      const response = await fetch(`${OPENCLAW_BASE_URL}/overview`, {
        method: 'HEAD',
        timeout: 5000,
      });
      
      if (!response.ok) {
        throw new Error('OpenClaw网关未响应');
      }
      
      this.isConnected = true;
      console.log('OpenClaw网关连接成功（HTTP）');
    } catch (error) {
      console.error('连接到OpenClaw网关失败:', error);
      throw error;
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