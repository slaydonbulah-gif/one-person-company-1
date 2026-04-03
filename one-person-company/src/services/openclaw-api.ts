const OPENCLAW_BASE_URL = 'http://127.0.0.1:18789';
const SESSION_ID = 'fixed-main-session-20260317'; // 使用固定会话ID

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

class OpenClawAPI {
  private ws: WebSocket | null = null;
  private messageHandlers: ((message: OpenClawMessage) => void)[] = [];
  private connectionPromise: Promise<void> | null = null;

  // 连接OpenClaw网关
  async connect(): Promise<void> {
    if (this.connectionPromise) {
      return this.connectionPromise;
    }

    this.connectionPromise = new Promise(async (resolve, reject) => {
      try {
        // 1. 首先检查网关是否在线
        const isAlive = await this.checkGateway();
        if (!isAlive) {
          throw new Error('OpenClaw网关未响应');
        }

        // 2. 创建或获取会话
        await this.ensureSession();

        // 3. 建立WebSocket连接
        await this.setupWebSocket();

        resolve();
      } catch (error) {
        this.connectionPromise = null;
        reject(error);
      }
    });

    return this.connectionPromise;
  }

  // 断开连接
  disconnect(): void {
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
    this.connectionPromise = null;
  }

  // 发送消息
  async sendMessage(content: string): Promise<OpenClawMessage> {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) {
      await this.connect();
    }

    return new Promise((resolve, reject) => {
      const messageId = `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      const message: OpenClawMessage = {
        id: messageId,
        content,
        role: 'user',
        timestamp: Date.now(),
      };

      const timeout = setTimeout(() => {
        reject(new Error('消息发送超时'));
      }, 30000);

      const handler = (response: OpenClawMessage) => {
        if (response.id.startsWith(`resp_${messageId}`)) {
          clearTimeout(timeout);
          const index = this.messageHandlers.indexOf(handler);
          if (index > -1) {
            this.messageHandlers.splice(index, 1);
          }
          resolve(response);
        }
      };

      this.messageHandlers.push(handler);

      // 发送RPC请求到WebSocket
      const payload = {
        type: 'req',
        id: messageId,
        method: 'chat.send',
        params: {
          sessionKey: SESSION_ID,
          message: content,
          idempotencyKey: messageId,
        },
      };
      console.log('发送WebSocket RPC请求:', payload);
      this.ws?.send(JSON.stringify(payload));
    });
  }

  // 获取历史消息
  async getHistory(): Promise<OpenClawMessage[]> {
    try {
      if (!this.ws || this.ws.readyState !== WebSocket.OPEN) {
        await this.connect();
      }

      return new Promise((resolve, reject) => {
        const requestId = `hist_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        
        const timeout = setTimeout(() => {
          reject(new Error('获取历史超时'));
        }, 30000);

        const handler = (response: any) => {
          if (response.id === requestId) {
            clearTimeout(timeout);
            if (response.ok && response.payload && response.payload.messages) {
              // 转换消息格式
              const messages: OpenClawMessage[] = response.payload.messages.map((msg: any) => ({
                id: msg.id || `msg_${Date.now()}`,
                content: msg.content || msg.message,
                role: msg.role || 'user',
                timestamp: msg.timestamp || Date.now(),
              }));
              resolve(messages);
            } else {
              reject(new Error(response.error?.message || '获取历史失败'));
            }
          }
        };

        // 临时存储处理器
        const originalOnMessage = this.ws?.onmessage;
        this.ws!.onmessage = (event) => {
          try {
            const data = JSON.parse(event.data);
            if (data.type === 'res' && data.id === requestId) {
              handler(data);
            }
          } catch (error) {
            console.error('历史响应解析错误:', error);
          }
        };

        // 发送chat.history请求
        const payload = {
          type: 'req',
          id: requestId,
          method: 'chat.history',
          params: {
            sessionKey: SESSION_ID,
            limit: 50,
          },
        };
        console.log('发送chat.history请求:', payload);
        this.ws?.send(JSON.stringify(payload));

        // 恢复原始处理器（简化处理，实际需要更复杂的处理）
        setTimeout(() => {
          this.ws!.onmessage = originalOnMessage;
        }, 31000);
      });
    } catch (error) {
      console.warn('获取历史消息失败，返回空数组:', error);
      return [];
    }
  }

  // 清空会话
  async clearSession(): Promise<void> {
    try {
      await fetch(`${OPENCLAW_BASE_URL}/sessions/${SESSION_ID}`, {
        method: 'DELETE',
      });
    } catch (error) {
      console.warn('清空会话失败:', error);
    }
  }

  // 检查网关状态
  private async checkGateway(): Promise<boolean> {
    try {
      const response = await fetch(`${OPENCLAW_BASE_URL}/overview`, {
        method: 'HEAD',
        timeout: 5000,
      });
      return response.ok;
    } catch (error) {
      console.warn('网关检查失败:', error);
      return false;
    }
  }

  // 确保会话存在
  private async ensureSession(): Promise<void> {
    try {
      const response = await fetch(`${OPENCLAW_BASE_URL}/api/v1/sessions/${SESSION_ID}`, {
        method: 'GET',
      });

      if (response.status === 404) {
        // 会话不存在，创建新会话
        await fetch(`${OPENCLAW_BASE_URL}/api/v1/sessions`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            session_id: SESSION_ID,
            metadata: {
              app: 'one-person-company',
              platform: 'web',
              created_at: Date.now(),
            },
          }),
        });
      }
    } catch (error) {
      console.warn('会话管理失败:', error);
      throw new Error('无法创建或获取会话');
    }
  }

  // 创建消息处理器
  private createMessageHandler(): (event: MessageEvent) => void {
    return (event: MessageEvent) => {
      console.log('WebSocket收到消息:', event.data);
      try {
        const data = JSON.parse(event.data);
        console.log('解析后的数据:', data);
        
        // 处理RPC响应
        if (data.type === 'res' && data.ok === true && data.payload) {
          // 这里需要根据method处理不同的响应
          // 对于chat.send，响应可能包含消息
          console.log('收到RPC响应:', data);
          
          // TODO: 根据method处理响应
          // 暂时假设chat.send返回消息
          if (data.id && data.payload.message) {
            const message: OpenClawMessage = {
              id: data.id || `msg_${Date.now()}`,
              content: data.payload.message,
              role: 'assistant',
              timestamp: Date.now(),
            };

            // 通知所有处理器
            this.messageHandlers.forEach(handler => {
              try {
                handler(message);
              } catch (error) {
                console.error('消息处理器错误:', error);
              }
            });
          }
        } else if (data.type === 'res' && data.ok === false) {
          console.error('RPC请求失败:', data.error);
        } else {
          console.log('收到其他类型数据:', data);
        }
      } catch (error) {
        console.error('消息解析错误:', error, event.data);
      }
    };
  }

  // 建立WebSocket连接（包含握手）
  private setupWebSocket(): Promise<void> {
    return new Promise((resolve, reject) => {
      const wsUrl = `ws://127.0.0.1:18789/ws?session_id=${SESSION_ID}&token=clawx-44eabb15036abeea5a48af9c2bfe9b80`;
      this.ws = new WebSocket(wsUrl);

      this.ws.onopen = () => {
        console.log('WebSocket连接已建立，发送connect握手请求', wsUrl);
        
        // 发送connect握手请求
        const connectRequestId = `connect_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        const connectPayload = {
          type: 'req',
          id: connectRequestId,
          method: 'connect',
          params: {
            minProtocol: 1,
            maxProtocol: 1,
            client: {
              id: 'gateway-client',
              displayName: '一人公司平台',
              version: '1.0.0',
              platform: 'web',
              mode: 'backend',
            },
            auth: {
              token: 'clawx-44eabb15036abeea5a48af9c2bfe9b80',
            },
            role: 'operator',
            scopes: ['admin', 'approvals', 'pairing'],
          },
        };
        
        console.log('发送connect握手请求:', connectPayload);
        this.ws.send(JSON.stringify(connectPayload));
        
        // 保存原始onmessage处理程序
        const originalOnMessage = this.ws.onmessage;
        
        // 设置握手响应处理器
        const connectHandler = (event: MessageEvent) => {
          try {
            const data = JSON.parse(event.data);
            console.log('握手响应:', data);
            
            if (data.type === 'res' && data.id === connectRequestId) {
              if (data.ok && data.payload && data.payload.type === 'hello-ok') {
                console.log('握手成功，收到hello-ok:', data.payload);
                
                // 握手成功后设置常规消息处理程序
                this.ws!.onmessage = this.createMessageHandler();
                
                resolve();
              } else {
                console.error('握手失败:', data.error);
                reject(new Error(`握手失败: ${data.error?.message || '未知错误'}`));
              }
              // 移除临时处理器
              this.ws?.removeEventListener('message', connectHandler);
            }
          } catch (error) {
            console.error('握手响应解析错误:', error);
          }
        };
        
        // 添加临时握手处理器
        this.ws.addEventListener('message', connectHandler);
        
        // 暂时清空onmessage，避免干扰
        this.ws.onmessage = null;
        
        // 设置握手超时
        setTimeout(() => {
          if (this.ws?.readyState === WebSocket.OPEN) {
            console.error('握手超时');
            reject(new Error('握手超时'));
            this.ws?.removeEventListener('message', connectHandler);
          }
        }, 10000);
      };

      this.ws.onerror = (error) => {
        console.error('WebSocket连接错误:', error, 'URL:', wsUrl);
        reject(new Error(`WebSocket连接失败: ${error}`));
      };

      this.ws.onclose = (event) => {
        console.log('WebSocket连接已关闭', 'code:', event.code, 'reason:', event.reason);
        this.ws = null;
      };

    });
  }

  // 通用RPC调用方法
  private async sendRPC<T = any>(method: string, params: any): Promise<T> {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) {
      await this.connect();
    }

    return new Promise((resolve, reject) => {
      const requestId = `rpc_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      
      const timeout = setTimeout(() => {
        reject(new Error(`RPC调用超时: ${method}`));
      }, 30000);

      const handler = (event: MessageEvent) => {
        try {
          const data = JSON.parse(event.data);
          if (data.type === 'res' && data.id === requestId) {
            clearTimeout(timeout);
            this.ws?.removeEventListener('message', handler);
            
            if (data.ok) {
              resolve(data.payload as T);
            } else {
              reject(new Error(data.error?.message || `RPC调用失败: ${method}`));
            }
          }
        } catch (error) {
          console.error('RPC响应解析错误:', error);
        }
      };

      // 添加临时处理器
      this.ws?.addEventListener('message', handler);

      // 发送RPC请求
      const payload = {
        type: 'req',
        id: requestId,
        method,
        params,
      };
      console.log(`发送RPC请求 ${method}:`, payload);
      this.ws?.send(JSON.stringify(payload));
    });
  }

  // 获取系统健康状态
  async getSystemHealth(): Promise<any> {
    try {
      return await this.sendRPC('health', {});
    } catch (error) {
      console.warn('获取系统健康状态失败:', error);
      return null;
    }
  }

  // 获取节点列表
  async getNodes(): Promise<any[]> {
    try {
      const result = await this.sendRPC('node.list', {});
      return result?.nodes || [];
    } catch (error) {
      console.warn('获取节点列表失败:', error);
      return [];
    }
  }

  // 获取会话列表
  async getSessions(): Promise<any[]> {
    try {
      const result = await this.sendRPC('sessions.list', {});
      return result?.sessions || [];
    } catch (error) {
      console.warn('获取会话列表失败:', error);
      return [];
    }
  }

  // 获取代理列表
  async getAgents(): Promise<any[]> {
    try {
      const result = await this.sendRPC('agents.list', {});
      return result?.agents || [];
    } catch (error) {
      console.warn('获取代理列表失败:', error);
      return [];
    }
  }
}

export { OpenClawAPI };

export const openclawAPI = new OpenClawAPI();

// 导出默认实例
export default openclawAPI;