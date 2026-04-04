import { OpenClawAPI } from './openclaw-api';
import { useRoleStore, type Role } from '../stores/roleStore';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
  roleId?: number; // 关联的角色ID
}

export interface RoleChatSession {
  roleId: number;
  role: Role;
  sessionId: string;
  messages: ChatMessage[];
  lastActive: number;
  unreadCount: number;
}

export class RoleChatService {
  private static instance: RoleChatService;
  private openclawAPI: OpenClawAPI;
  private sessions: Map<number, RoleChatSession> = new Map();
  private storageKey = 'role_chat_sessions';

  private constructor() {
    this.openclawAPI = new OpenClawAPI();
    this.loadSessions();
  }

  static getInstance(): RoleChatService {
    if (!RoleChatService.instance) {
      RoleChatService.instance = new RoleChatService();
    }
    return RoleChatService.instance;
  }

  // 生成角色会话ID
  private generateSessionId(roleId: number): string {
    return `agent:role:${roleId}`;
  }

  // 加载保存的会话
  private loadSessions(): void {
    try {
      const saved = localStorage.getItem(this.storageKey);
      if (saved) {
        const data = JSON.parse(saved);
        this.sessions = new Map(data);
      }
    } catch (error) {
      console.error('加载角色聊天会话失败:', error);
    }
  }

  // 保存会话到localStorage
  private saveSessions(): void {
    try {
      const data = Array.from(this.sessions.entries());
      localStorage.setItem(this.storageKey, JSON.stringify(data));
    } catch (error) {
      console.error('保存角色聊天会话失败:', error);
    }
  }

  // 为角色获取或创建会话
  getOrCreateSession(role: Role): RoleChatSession {
    let session = this.sessions.get(role.id);
    
    if (!session) {
      session = {
        roleId: role.id,
        role,
        sessionId: this.generateSessionId(role.id),
        messages: [],
        lastActive: Date.now(),
        unreadCount: 0,
      };
      this.sessions.set(role.id, session);
      this.saveSessions();
    }
    
    return session;
  }

  // 获取所有会话
  getAllSessions(): RoleChatSession[] {
    return Array.from(this.sessions.values());
  }

  // 获取活跃会话（按最后活跃时间排序）
  getActiveSessions(): RoleChatSession[] {
    return this.getAllSessions()
      .sort((a, b) => b.lastActive - a.lastActive);
  }

  // 发送消息到角色
  async sendMessage(role: Role, content: string): Promise<ChatMessage> {
    const session = this.getOrCreateSession(role);
    
    // 创建用户消息
    const userMessage: ChatMessage = {
      id: `msg_${Date.now()}_user`,
      role: 'user',
      content,
      timestamp: Date.now(),
      roleId: role.id,
    };

    // 添加到会话历史
    session.messages.push(userMessage);
    session.lastActive = Date.now();
    
    try {
      // 设置OpenClaw API使用角色特定的会话ID
      // 注意：我们创建一个新的OpenClawAPI实例来避免会话冲突
      const roleOpenClawAPI = new OpenClawAPI();
      
      // 构建系统提示词（包含角色信息）
      const systemPrompt = `你是${role.name}，${role.description}。请专注于你的专业领域，提供专业、准确的帮助。今天是${new Date().toLocaleDateString('zh-CN')}。`;
      
      // 构建消息历史（只发送当前消息，网关会处理上下文）
      const openaiMessages = [
        { role: 'system' as const, content: systemPrompt },
        { role: 'user' as const, content }
      ];
      
      console.log(`发送消息给角色 ${role.name}:`, { 
        content,
        sessionId: session.sessionId,
        roleId: role.id
      });
      
      const response = await fetch('http://127.0.0.1:18789/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer clawx-44eabb15036abeea5a48af9c2bfe9b80',
          'x-openclaw-agent-id': 'main',
          'x-openclaw-session-key': session.sessionId,
        },
        body: JSON.stringify({
          model: 'openclaw',
          messages: openaiMessages,
          stream: false,
          user: `role_${role.id}`,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP请求失败: ${response.status}`);
      }

      const data = await response.json();
      const reply = data.choices[0]?.message?.content || '抱歉，我没有得到有效回复。';
      
      // 创建助理消息
      const assistantMessage: ChatMessage = {
        id: `msg_${Date.now()}_assistant`,
        role: 'assistant',
        content: reply,
        timestamp: Date.now(),
        roleId: role.id,
      };

      // 添加到会话历史
      session.messages.push(assistantMessage);
      session.lastActive = Date.now();
      this.saveSessions();
      
      return assistantMessage;
      
    } catch (error) {
      console.error('发送消息给角色失败:', error);
      
      // 创建错误消息
      const errorMessage: ChatMessage = {
        id: `msg_${Date.now()}_error`,
        role: 'assistant',
        content: '抱歉，消息发送失败。请检查网络连接或稍后重试。',
        timestamp: Date.now(),
        roleId: role.id,
      };
      
      session.messages.push(errorMessage);
      this.saveSessions();
      
      throw error;
    }
  }

  // 获取角色的聊天历史
  getRoleMessages(roleId: number): ChatMessage[] {
    const session = this.sessions.get(roleId);
    return session ? session.messages : [];
  }

  // 清空角色聊天历史
  clearRoleHistory(roleId: number): void {
    const session = this.sessions.get(roleId);
    if (session) {
      session.messages = [];
      session.lastActive = Date.now();
      this.saveSessions();
    }
  }

  // 删除角色会话
  deleteRoleSession(roleId: number): void {
    this.sessions.delete(roleId);
    this.saveSessions();
  }

  // 更新会话最后活跃时间
  updateSessionActivity(roleId: number): void {
    const session = this.sessions.get(roleId);
    if (session) {
      session.lastActive = Date.now();
      session.unreadCount = 0; // 重置未读计数
      this.saveSessions();
    }
  }

  // 标记消息为未读
  markAsUnread(roleId: number): void {
    const session = this.sessions.get(roleId);
    if (session) {
      session.unreadCount += 1;
      this.saveSessions();
    }
  }

  // 同步雇佣的角色
  syncHiredRoles(): void {
    const { hiredRoles } = useRoleStore.getState();
    
    // 为每个雇佣的角色创建会话
    hiredRoles.forEach(role => {
      this.getOrCreateSession(role);
    });
    
    // 清理已解雇的角色的会话
    const hiredRoleIds = new Set(hiredRoles.map(r => r.id));
    for (const roleId of this.sessions.keys()) {
      if (!hiredRoleIds.has(roleId)) {
        this.sessions.delete(roleId);
      }
    }
    
    this.saveSessions();
  }
}

// 导出单例实例
export const roleChatService = RoleChatService.getInstance();