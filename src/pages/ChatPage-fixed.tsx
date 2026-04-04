import { useState, useEffect, useRef } from 'react';
import openclawAPI from '../services/openclaw-api';
import { useChatConfigStore } from '../stores/chatConfigStore';
import { useRoleStore } from '../stores/roleStore';
import { roleChatService, type RoleChatSession } from '../services/role-chat-service';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  name: string;
  content: string;
  time: string;
  avatar: string;
  color: string;
  roleId?: number; // 新增：关联的角色ID，null表示默认AI助手
}

const ChatPage: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>(() => {
    // 从localStorage加载保存的消息，过滤掉思考消息（避免卡住状态）
    try {
      const saved = localStorage.getItem('openclaw_chat_messages');
      if (saved) {
        const parsed = JSON.parse(saved);
        // 确保id是字符串类型，并过滤掉思考消息
        return parsed
          .map((msg: any) => ({
            ...msg,
            id: String(msg.id)
          }))
          .filter(msg => !String(msg.id).startsWith('thinking_'));
      }
    } catch (error) {
      console.error('加载聊天历史失败:', error);
    }
    return [];
  });
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [selectedRoleId, setSelectedRoleId] = useState<number | null>(null); // null表示默认AI助手
  const [sessions, setSessions] = useState<RoleChatSession[]>([]);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const isMountedRef = useRef(true);

  const { hiredRoles } = useRoleStore();

  // 保存消息到localStorage
  useEffect(() => {
    try {
      localStorage.setItem('openclaw_chat_messages', JSON.stringify(messages));
    } catch (error) {
      console.error('保存聊天历史失败:', error);
    }
  }, [messages]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // 初始化：同步角色会话
  useEffect(() => {
    let isMounted = true;
    isMountedRef.current = true;
    let retryTimeout: NodeJS.Timeout | null = null;
    
    // 同步角色会话
    roleChatService.syncHiredRoles();
    const loadedSessions = roleChatService.getAllSessions();
    setSessions(loadedSessions);
    
    // 初始化连接并加载历史消息
    const initChat = async () => {
      if (!isMounted) return;
      
      try {
        console.log('正在连接到 OpenClaw...');
        await openclawAPI.connect();
        if (!isMounted) return;
        
        console.log('OpenClaw HTTP连接成功');
        setIsConnected(true);
        
        // 尝试加载历史消息（非必需，失败不影响聊天）
        try {
          console.log('正在加载历史消息...');
          const history = await openclawAPI.getHistory();
          if (!isMounted) return;
          
          console.log('历史消息:', history);
          
          if (history.length > 0) {
            // 转换历史消息格式
            const formattedHistory = history.map(msg => ({
              id: `msg_${msg.timestamp || Date.now()}`,
              role: msg.role as 'user' | 'assistant',
              name: msg.role === 'user' ? '你' : 'AI助手',
              content: msg.content,
              time: msg.timestamp ? new Date(msg.timestamp).toLocaleTimeString() : new Date().toLocaleTimeString(),
              avatar: '',
              color: msg.role === 'user' ? 'slate' : 'primary',
            }));
            
            setMessages(prev => {
              const existingIds = new Set(prev.map(m => m.id));
              const newMessages = formattedHistory.filter(msg => !existingIds.has(msg.id));
              return [...prev, ...newMessages];
            });
          }
        } catch (historyError) {
          console.warn('加载历史消息失败（可能端点不支持）:', historyError);
        }
      } catch (error) {
        console.error('连接到OpenClaw失败:', error);
        if (!isMounted) return;
        
        // 5秒后重试
        if (isMounted) {
          retryTimeout = setTimeout(() => {
            initChat();
          }, 5000);
        }
      }
    };
    
    initChat();
    
    // 清理函数
    return () => {
      isMounted = false;
      isMountedRef.current = false;
      if (retryTimeout) clearTimeout(retryTimeout);
      openclawAPI.disconnect();
      // 不再取消正在进行的请求，让它们自然完成
      // 只清理引用，避免内存泄漏
      abortControllerRef.current = null;
      // 清理localStorage中的思考消息（避免卡住状态）
      try {
        const saved = localStorage.getItem('openclaw_chat_messages');
        if (saved) {
          const parsed = JSON.parse(saved);
          const filtered = parsed.filter((msg: any) => !String(msg.id).startsWith('thinking_'));
          localStorage.setItem('openclaw_chat_messages', JSON.stringify(filtered));
        }
      } catch (error) {
        console.error('清理思考消息失败:', error);
      }
    };
  }, []);

  // 当雇佣的角色变化时，同步会话
  useEffect(() => {
    roleChatService.syncHiredRoles();
    const updatedSessions = roleChatService.getAllSessions();
    setSessions(updatedSessions);
    
    // 如果当前选中的角色被解雇了，切换到默认AI助手
    if (selectedRoleId && !updatedSessions.find(s => s.roleId === selectedRoleId)) {
      setSelectedRoleId(null);
    }
  }, [hiredRoles]);

  // 加载选中角色的消息
  const loadMessages = (roleId: number | null) => {
    if (roleId === null) {
      // 加载默认AI助手的消息（从localStorage）
      try {
        const saved = localStorage.getItem('openclaw_chat_messages');
        if (saved) {
          const parsed = JSON.parse(saved);
          // 过滤掉角色相关的消息，只显示默认消息
          const defaultMessages = parsed
            .filter((msg: any) => msg.roleId === undefined || msg.roleId === null)
            .map((msg: any) => ({
              ...msg,
              id: String(msg.id),
              name: msg.role === 'user' ? '你' : 'AI助手',
              avatar: '',
              color: msg.role === 'user' ? 'slate' : 'primary',
            }));
          setMessages(defaultMessages);
        }
      } catch (error) {
        console.error('加载默认消息失败:', error);
      }
    } else {
      // 加载角色的消息
      const chatMessages = roleChatService.getRoleMessages(roleId);
      
      const formattedMessages: Message[] = chatMessages.map(msg => {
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
    }
  };

  // 切换选中角色
  const selectRole = (roleId: number | null) => {
    setSelectedRoleId(roleId);
    loadMessages(roleId);
    setInputMessage('');
  };

  const sendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return;
    
    // 获取当前组件是否挂载
    const currentIsMounted = isMountedRef.current;
    
    // 获取配置
    const { config } = useChatConfigStore.getState();
    
    // 如果没有连接，尝试重新连接
    if (!isConnected) {
      try {
        await openclawAPI.connect();
        if (!currentIsMounted) return;
        setIsConnected(true);
      } catch (error) {
        console.error('重新连接失败:', error);
        if (!currentIsMounted) return;
        setMessages(prev => [...prev, {
          id: `msg_${Date.now()}_conn_error`,
          role: 'assistant',
          name: 'AI助手',
          content: '连接失败，无法发送消息。',
          time: new Date().toLocaleTimeString(),
          avatar: '',
          color: 'primary'
        }]);
        return;
      }
    }

    const userMsg: Message = {
      id: `msg_${Date.now()}_user`,
      role: 'user',
      name: '你',
      content: inputMessage,
      time: new Date().toLocaleTimeString(),
      avatar: '',
      color: 'slate',
      roleId: selectedRoleId || undefined,
    };
    
    // 添加临时思考消息
    const thinkingId = `thinking_${Date.now()}`;
    const thinkingMsg: Message = {
      id: thinkingId,
      role: 'assistant',
      name: selectedRoleId ? sessions.find(s => s.roleId === selectedRoleId)?.role.name || 'AI助手' : 'AI助手',
      content: '正在思考...',
      time: new Date().toLocaleTimeString(),
      avatar: '',
      color: 'primary',
      roleId: selectedRoleId || undefined,
    };
    
    if (currentIsMounted) {
      setMessages(prev => [...prev, userMsg, thinkingMsg]);
      setInputMessage('');
      setIsLoading(true);
    }

    try {
      // 如果已有正在进行的请求，取消它
      if (abortControllerRef.current) {
        console.log('取消前一个正在进行的请求');
        abortControllerRef.current.abort();
        abortControllerRef.current = null;
      }
      
      // 创建新的AbortController（用于可能的取消，但不设置超时）
      abortControllerRef.current = new AbortController();
      
      // 计算历史：当前消息（排除思考消息） + 刚添加的用户消息
      const historyWithoutThinking = messages.filter(msg => !String(msg.id).startsWith('thinking_'));
      const currentHistory = [...historyWithoutThinking, userMsg];
      
      console.log('发送消息:', inputMessage, '历史长度:', currentHistory.length, '过滤后历史:', historyWithoutThinking.length);
      
      let response;
      
      if (selectedRoleId) {
        // 发送给角色
        const currentSession = sessions.find(s => s.roleId === selectedRoleId);
        if (!currentSession) throw new Error('找不到角色会话');
        
        response = await roleChatService.sendMessage(currentSession.role, inputMessage);
      } else {
        // 发送给默认AI助手
        const config = useChatConfigStore.getState().config;
        
        response = await openclawAPI.sendMessage(inputMessage, currentHistory, {
          signal: abortControllerRef.current.signal,
          memoryDepth: config.memoryDepth
        });
      }
      
      // 检查组件是否仍然挂载
      if (!currentIsMounted) {
        console.log('组件已卸载，忽略响应');
        return;
      }
      
      console.log('收到响应:', response);
      
      // 移除临时思考消息，添加真实回复
      const aiMsg: Message = {
        id: `msg_${Date.now()}_ai`,
        role: 'assistant',
        name: selectedRoleId ? sessions.find(s => s.roleId === selectedRoleId)?.role.name || 'AI助手' : 'AI助手',
        content: response.content,
        time: new Date().toLocaleTimeString(),
        avatar: '',
        color: 'primary',
        roleId: selectedRoleId || undefined,
      };
      console.log('正在更新UI: 移除thinking消息', thinkingId, '添加AI消息:', aiMsg.id);
      setMessages(prev => {
        const filtered = prev.filter(msg => msg.id !== thinkingId);
        console.log('过滤后消息数量:', filtered.length, '原数量:', prev.length);
        const updated = filtered.concat(aiMsg);
        console.log('更新后消息数量:', updated.length);
        return updated;
      });
    } catch (error) {
      console.error('发送消息失败:', error);
      
      // 检查组件是否仍然挂载
      if (!currentIsMounted) {
        console.log('组件已卸载，忽略错误');
        return;
      }
      
      // 如果是取消错误，不显示错误消息，直接移除思考消息
      if (error.message.includes('请求被取消')) {
        console.log('请求被用户取消，移除思考消息');
        setMessages(prev => prev.filter(msg => msg.id !== thinkingId));
      } else {
        // 移除临时思考消息，添加错误消息
        const errorMsg: Message = {
          id: `msg_${Date.now()}_error`,
          role: 'assistant',
          name: selectedRoleId ? sessions.find(s => s.roleId === selectedRoleId)?.role.name || 'AI助手' : 'AI助手',
          content: '抱歉，消息发送失败。请检查网络连接或稍后重试。',
          time: new Date().toLocaleTimeString(),
          avatar: '',
          color: 'primary',
          roleId: selectedRoleId || undefined,
        };
        console.log('发送失败，更新UI: 移除thinking消息', thinkingId, '添加错误消息');
        setMessages(prev => prev.filter(msg => msg.id !== thinkingId).concat(errorMsg));
      }
    } finally {
      // 检查组件是否仍然挂载
      if (currentIsMounted) {
        // 清理abortController
        abortControllerRef.current = null;
        setIsLoading(false);
      }
    }
  };

  const currentSession = selectedRoleId 
    ? sessions.find(s => s.roleId === selectedRoleId)?.role 
    : { name: 'AI助手', avatar: '', description: '默认AI助手' };

  return (
    <div className="flex h-full w-full overflow-hidden">
      <div className="flex-1 flex flex-col relative min-h-0 bg-black/20 backdrop-blur-sm">
        <div className="py-2 px-4 border-b border-orange-500/10 bg-black/10 backdrop-blur-sm flex items-center justify-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-cover bg-center border border-primary/50">
              <img
                className="w-full h-full rounded-full object-cover"
                src={currentSession.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=default'}
                alt={currentSession.name}
              />
            </div>
            <div className="flex flex-col">
              <h1 className="font-bold text-slate-100 leading-tight text-sm">{currentSession.name}</h1>
              <p className="text-[10px] text-slate-400 leading-tight">{currentSession.description || '在线'}</p>
            </div>
          </div>
          
          <div className="flex-1" />
          
          <div className="flex items-center gap-3">
            {isConnected && (
              <div className="flex items-center gap-1 text-green-400 text-sm">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span>在线</span>
              </div>
            )}
            {isLoading && (
              <div className="flex items-center gap-1 text-primary text-sm">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span>正在思考...</span>
              </div>
            )}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-6 custom-scrollbar pb-32">
          {messages.map(msg => (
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
          ))}
          <div ref={messagesEndRef} />
        </div>

        <div className="absolute bottom-16 left-0 right-0 px-6 flex justify-center pointer-events-none">
          <div className="glass-input w-full max-w-3xl rounded-full flex items-center gap-1.5 pointer-events-auto shadow-[0_8px_32px_rgba(0,0,0,0.5)] py-1 px-2.5">
            <button className="p-1.5 text-slate-400 hover:text-primary transition-colors">
              <span className="material-symbols-outlined text-lg">attach_file</span>
            </button>
            <input
              className="flex-1 bg-transparent border-none text-slate-200 focus:ring-0 placeholder-slate-500 text-sm h-full py-1"
              placeholder="Type your message..."
              type="text"
              value={inputMessage}
              onChange={e => setInputMessage(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && sendMessage()}
              disabled={isLoading}
            />
            <button
              onClick={sendMessage}
              disabled={isLoading}
              className="bg-primary text-white p-1.5 rounded-full hover:bg-primary/90 transition-all neon-glow flex items-center justify-center disabled:opacity-50"
            >
              <span className="material-symbols-outlined text-lg">send</span>
            </button>
          </div>
        </div>
      </div>

      <aside className="w-64 flex flex-col shrink-0 overflow-x-visible bg-transparent">
        <div className="p-5 border-b border-orange-500/10">
          <h3 className="text-sm font-bold text-slate-200 uppercase tracking-widest flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px] text-primary">chat</span>
            聊天列表
          </h3>
        </div>
        <div className="flex-1 overflow-y-auto flex flex-col gap-3 custom-scrollbar overflow-x-visible pl-0 pr-4">
          {/* 默认AI助手 */}
          <div 
            className={`p-3 rounded-l-none rounded-r-xl flex items-center gap-3 cursor-pointer transition-all ${
              selectedRoleId === null 
                ? 'bg-black/20 border-r-2 border-orange-500' 
                : 'hover:bg-black/10 border-r-2 border-transparent'
            }`}
            onClick={() => selectRole(null)}
          >
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-cover bg-center border border-primary/30">
                <img
                  className="w-full h-full rounded-full object-cover"
                  src="https://api.dicebear.com/7.x/avataaars/svg?seed=default"
                  alt="AI助手"
                />
              </div>
              <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 ${isConnected ? 'bg-green-500' : 'bg-red-500'} rounded-full border border-[#120a07]`} />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-semibold text-slate-200 truncate">AI助手</h4>
              <p className="text-[11px] text-slate-500 truncate">{isConnected ? '在线' : '离线'}</p>
            </div>
          </div>
          
          {/* 已雇佣角色列表 */}
          {sessions.map(session => (
            <div 
              key={session.roleId}
              className={`p-3 rounded-l-none rounded-r-xl flex items-center gap-3 cursor-pointer transition-all ${
                selectedRoleId === session.roleId 
                  ? 'bg-black/20 border-r-2 border-orange-500' 
                  : 'hover:bg-black/10 border-r-2 border-transparent'
              }`}
              onClick={() => selectRole(session.roleId)}
            >
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-cover bg-center border border-primary/30 overflow-hidden">
                  <img
                    className="w-full h-full object-cover"
                    src={session.role.image || 'https://api.dicebear.com/7.x/avataaars/svg?seed=default'}
                    alt={session.role.name}
                  />
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border border-[#120a07]" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center">
                  <h4 className="text-sm font-semibold text-slate-200 truncate">{session.role.name}</h4>
                  {session.unreadCount > 0 && (
                    <span className="bg-red-500 text-white text-xs rounded-full px-1.5 py-0.5 min-w-[18px] text-center">
                      {session.unreadCount}
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-slate-500 truncate">{session.role.category}</p>
                <p className="text-[10px] text-slate-600 mt-1 truncate">
                  {session.messages.length} 条消息 · {new Date(session.lastActive).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                </p>
              </div>
            </div>
          ))}
          
          {sessions.length === 0 && (
            <div className="p-3 text-center text-slate-500 text-sm">
              还没有雇佣角色
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};

export default ChatPage;