import { useState, useEffect, useRef } from 'react';
import { roleChatService, type RoleChatSession } from '../services/role-chat-service';
import { useRoleStore } from '../stores/roleStore';
import openclawAPI from '../services/openclaw-api';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  name: string;
  content: string;
  time: string;
  avatar: string;
  color: string;
  roleId?: number;
}

const ChatPage: React.FC = () => {
  const { hiredRoles } = useRoleStore();
  const [sessions, setSessions] = useState<RoleChatSession[]>([]);
  const [selectedRoleId, setSelectedRoleId] = useState<number | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const isMountedRef = useRef(true);

  // 初始化：同步角色会话
  useEffect(() => {
    isMountedRef.current = true;
    roleChatService.syncHiredRoles();
    
    // 加载会话
    const loadedSessions = roleChatService.getAllSessions();
    setSessions(loadedSessions);
    
    // 自动选择第一个会话
    if (loadedSessions.length > 0 && !selectedRoleId) {
      const firstSession = loadedSessions[0];
      setSelectedRoleId(firstSession.roleId);
      loadMessages(firstSession.roleId);
    }
    
    // 连接网关（用于主聊天，如果有的话）
    const connectToGateway = async () => {
      try {
        await openclawAPI.connect();
        if (isMountedRef.current) {
          setIsConnected(true);
        }
      } catch (error) {
        console.error('连接网关失败:', error);
      }
    };
    
    connectToGateway();
    
    return () => {
      isMountedRef.current = false;
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
        abortControllerRef.current = null;
      }
    };
  }, []);

  // 当雇佣的角色变化时，同步会话
  useEffect(() => {
    roleChatService.syncHiredRoles();
    const updatedSessions = roleChatService.getAllSessions();
    setSessions(updatedSessions);
    
    // 如果当前选中的角色被解雇了，选择另一个角色
    if (selectedRoleId && !updatedSessions.find(s => s.roleId === selectedRoleId)) {
      if (updatedSessions.length > 0) {
        const newSelectedRoleId = updatedSessions[0].roleId;
        setSelectedRoleId(newSelectedRoleId);
        loadMessages(newSelectedRoleId);
      } else {
        setSelectedRoleId(null);
        setMessages([]);
      }
    }
  }, [hiredRoles]);

  // 加载选中角色的消息
  const loadMessages = (roleId: number) => {
    const chatMessages = roleChatService.getRoleMessages(roleId);
    
    const formattedMessages: ChatMessage[] = chatMessages.map(msg => {
      const session = sessions.find(s => s.roleId === roleId);
      const role = session?.role;
      
      return {
        id: msg.id,
        role: msg.role,
        name: role?.name || (msg.role === 'user' ? '你' : 'AI助手'),
        content: msg.content,
        time: new Date(msg.timestamp).toLocaleTimeString(),
        avatar: role?.image || (msg.role === 'user' ? '' : ''),
        color: msg.role === 'user' ? 'slate' : 'primary',
        roleId: roleId,
      };
    });
    
    setMessages(formattedMessages);
    
    // 更新会话活动时间
    roleChatService.updateSessionActivity(roleId);
  };

  // 切换选中角色
  const selectRole = (roleId: number) => {
    setSelectedRoleId(roleId);
    loadMessages(roleId);
    setInputMessage('');
  };

  // 发送消息
  const sendMessage = async () => {
    if (!inputMessage.trim() || isLoading || !selectedRoleId) return;
    
    const currentSession = sessions.find(s => s.roleId === selectedRoleId);
    if (!currentSession) return;
    
    const userMsg: ChatMessage = {
      id: `msg_${Date.now()}_user`,
      role: 'user',
      name: '你',
      content: inputMessage,
      time: new Date().toLocaleTimeString(),
      avatar: '',
      color: 'slate',
      roleId: selectedRoleId,
    };
    
    // 立即显示用户消息
    setMessages(prev => [...prev, userMsg]);
    setInputMessage('');
    setIsLoading(true);

    try {
      // 创建新的AbortController
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      abortControllerRef.current = new AbortController();
      
      // 发送消息给角色
      const response = await roleChatService.sendMessage(currentSession.role, inputMessage);
      
      // 添加AI回复
      const assistantMsg: ChatMessage = {
        id: `msg_${Date.now()}_assistant`,
        role: 'assistant',
        name: currentSession.role.name,
        content: response.content,
        time: new Date(response.timestamp).toLocaleTimeString(),
        avatar: currentSession.role.image || '',
        color: 'primary',
        roleId: selectedRoleId,
      };
      
      setMessages(prev => [...prev, assistantMsg]);
      
      // 更新会话列表中的最后活跃时间
      const updatedSessions = roleChatService.getAllSessions();
      setSessions(updatedSessions);
      
    } catch (error) {
      console.error('发送消息失败:', error);
      
      // 如果是取消错误，不显示错误消息
      if (error instanceof Error && error.message.includes('请求被取消')) {
        console.log('请求被取消，移除临时消息');
        // 移除最后一条用户消息（因为我们立即显示了它）
        setMessages(prev => prev.filter(msg => msg.id !== userMsg.id));
      } else {
        // 显示错误消息
        const errorMsg: ChatMessage = {
          id: `msg_${Date.now()}_error`,
          role: 'assistant',
          name: currentSession.role.name,
          content: '抱歉，消息发送失败。请检查网络连接或稍后重试。',
          time: new Date().toLocaleTimeString(),
          avatar: currentSession.role.image || '',
          color: 'primary',
          roleId: selectedRoleId,
        };
        
        setMessages(prev => [...prev, errorMsg]);
      }
    } finally {
      if (isMountedRef.current) {
        abortControllerRef.current = null;
        setIsLoading(false);
      }
    }
  };

  // 自动滚动到底部
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const selectedSession = sessions.find(s => s.roleId === selectedRoleId);

  return (
    <div className="flex h-full w-full overflow-hidden">
      {/* 左侧角色列表 */}
      <div className="w-64 border-r border-orange-500/10 bg-black/10 backdrop-blur-sm flex flex-col">
        <div className="p-4 border-b border-orange-500/10">
          <h2 className="text-sm font-semibold text-slate-300 mb-3">已雇佣角色</h2>
          <div className="space-y-2">
            {sessions.map(session => (
              <div
                key={session.roleId}
                onClick={() => selectRole(session.roleId)}
                className={`p-3 rounded-lg cursor-pointer transition-all ${
                  selectedRoleId === session.roleId
                    ? 'bg-primary/20 border border-primary/30'
                    : 'hover:bg-white/5 border border-transparent'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden bg-cover bg-center border border-primary/30">
                    <img
                      className="w-full h-full object-cover"
                      src={session.role.image || 'https://api.dicebear.com/7.x/avataaars/svg?seed=default'}
                      alt={session.role.name}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center">
                      <h3 className="text-sm font-medium text-white truncate">{session.role.name}</h3>
                      {session.unreadCount > 0 && (
                        <span className="bg-red-500 text-white text-xs rounded-full px-2 py-0.5">
                          {session.unreadCount}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-400 truncate">{session.role.category}</p>
                    <p className="text-xs text-slate-500 mt-1">
                      {session.messages.length} 条消息 · {new Date(session.lastActive).toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}
            
            {sessions.length === 0 && (
              <div className="p-4 text-center text-slate-500">
                <p className="text-sm">还没有雇佣角色</p>
                <p className="text-xs mt-1">前往"我的公司"雇佣角色开始聊天</p>
              </div>
            )}
          </div>
        </div>
        
        {/* 连接状态 */}
        <div className="mt-auto p-4 border-t border-orange-500/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
              <span className="text-xs text-slate-400">
                {isConnected ? 'AI 已连接' : 'AI 未连接'}
              </span>
            </div>
            <span className="text-xs text-slate-500">
              {sessions.length} 个角色
            </span>
          </div>
        </div>
      </div>

      {/* 右侧聊天区域 */}
      <div className="flex-1 flex flex-col relative min-h-0 bg-black/20 backdrop-blur-sm">
        {/* 头部 */}
        <div className="py-4 px-6 border-b border-orange-500/10 bg-black/10 backdrop-blur-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {selectedSession ? (
                <>
                  <div className="w-12 h-12 rounded-full bg-cover bg-center border border-primary/50">
                    <img
                      className="w-full h-full rounded-full object-cover"
                      src={selectedSession.role.image || 'https://api.dicebear.com/7.x/avataaars/svg?seed=default'}
                      alt={selectedSession.role.name}
                    />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-white">{selectedSession.role.name}</h2>
                    <p className="text-sm text-slate-400">{selectedSession.role.description}</p>
                  </div>
                </>
              ) : (
                <div>
                  <h2 className="text-lg font-bold text-white">聊天界面</h2>
                  <p className="text-sm text-slate-400">选择一个角色开始对话</p>
                </div>
              )}
            </div>
            
            <div className="flex items-center gap-2">
              {isConnected && (
                <div className="flex items-center gap-1 text-green-400 text-sm">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span>在线</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 消息列表 */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
          {messages.length === 0 && selectedSession ? (
            <div className="h-full flex items-center justify-center">
              <div className="text-center text-slate-500">
                <div className="text-4xl mb-4">👋</div>
                <h3 className="text-lg font-medium text-white mb-2">开始与 {selectedSession.role.name} 对话</h3>
                <p className="text-sm">发送第一条消息开始聊天</p>
              </div>
            </div>
          ) : messages.length === 0 && !selectedSession ? (
            <div className="h-full flex items-center justify-center">
              <div className="text-center text-slate-500">
                <div className="text-4xl mb-4">🤖</div>
                <h3 className="text-lg font-medium text-white mb-2">选择一个角色开始聊天</h3>
                <p className="text-sm">左侧列表中选择已雇佣的角色</p>
              </div>
            </div>
          ) : (
            messages.map(msg => (
              <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[70%] rounded-2xl px-4 py-3 ${msg.role === 'user' ? 'bg-primary/20 rounded-br-none' : 'bg-slate-800/50 rounded-bl-none'}`}>
                  <div className="flex items-center gap-2 mb-1">
                    {msg.role !== 'user' && msg.avatar && (
                      <img
                        className="w-6 h-6 rounded-full"
                        src={msg.avatar}
                        alt={msg.name}
                      />
                    )}
                    <span className={`text-xs font-semibold ${msg.role === 'user' ? 'text-primary' : 'text-slate-300'}`}>
                      {msg.name}
                    </span>
                    <span className="text-xs text-slate-500">{msg.time}</span>
                  </div>
                  <div className="text-white text-sm whitespace-pre-wrap">{msg.content}</div>
                </div>
              </div>
            ))
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* 输入区域 */}
        <div className="p-6 border-t border-orange-500/10 bg-black/10 backdrop-blur-sm">
          <div className="flex gap-4">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
              placeholder={selectedSession ? `发送消息给 ${selectedSession.role.name}...` : '请先选择一个角色...'}
              className="flex-1 bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-primary/50"
              disabled={!selectedSession || isLoading}
            />
            <button
              onClick={sendMessage}
              disabled={!selectedSession || isLoading || !inputMessage.trim()}
              className="bg-primary text-white px-6 py-3 rounded-xl font-semibold hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? '发送中...' : '发送'}
            </button>
          </div>
          {isLoading && (
            <div className="mt-4 flex items-center gap-2 text-slate-400 text-sm">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span>AI正在思考...</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChatPage;