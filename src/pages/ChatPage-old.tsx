import { useState, useEffect, useRef } from 'react';
import openclawAPI from '../services/openclaw-api';
import { useChatConfigStore } from '../stores/chatConfigStore';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  name: string;
  content: string;
  time: string;
  avatar: string;
  color: string;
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
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const isMountedRef = useRef(true);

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

  useEffect(() => {
    let isMounted = true;
    isMountedRef.current = true;
    let retryTimeout: NodeJS.Timeout | null = null;
    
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
            const formattedMessages: Message[] = history.map((msg, index) => ({
              id: `history_${Date.now()}_${index}`,
              role: msg.role === 'user' ? 'user' : 'assistant',
              name: msg.role === 'user' ? '你' : 'AI助手',
              content: msg.content,
              time: new Date(msg.timestamp).toLocaleTimeString(),
              avatar: '',
              color: msg.role === 'user' ? 'slate' : 'primary'
            }));
            setMessages(formattedMessages);
          }
        } catch (historyError) {
          if (!isMounted) return;
          console.warn('加载历史消息失败（不影响聊天）:', historyError);
          // 历史消息不是必需的，继续聊天
        }
        
      } catch (error) {
        if (!isMounted) return;
        console.error('连接到 OpenClaw 失败:', error);
        setIsConnected(false);
        
        // 添加错误消息
        setMessages([{
          id: 'msg_init_error',
          role: 'assistant',
          name: 'AI助手',
          content: '连接失败，请检查OpenClaw网关是否运行。',
          time: new Date().toLocaleTimeString(),
          avatar: '',
          color: 'primary'
        }]);
        
        // 5秒后重试
        if (retryTimeout) clearTimeout(retryTimeout);
        retryTimeout = setTimeout(initChat, 5000);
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
      color: 'slate'
    };
    
    // 添加临时思考消息
    const thinkingId = `thinking_${Date.now()}`;
    const thinkingMsg: Message = {
      id: thinkingId,
      role: 'assistant',
      name: 'AI助手',
      content: '正在思考...',
      time: new Date().toLocaleTimeString(),
      avatar: '',
      color: 'primary'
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
      
      // 使用 OpenClaw API 发送消息，传递历史上下文和取消信号
      const response = await openclawAPI.sendMessage(inputMessage, currentHistory, {
        signal: abortControllerRef.current.signal,
        memoryDepth: config.memoryDepth
      });
      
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
        name: 'AI助手',
        content: response.content,
        time: new Date().toLocaleTimeString(),
        avatar: '',
        color: 'primary'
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
          name: 'AI助手',
          content: '抱歉，消息发送失败。请检查网络连接或稍后重试。',
          time: new Date().toLocaleTimeString(),
          avatar: '',
          color: 'primary'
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

  const currentSession = { name: 'AI助手', avatar: '' };

  return (
    <div className="flex h-full w-full overflow-hidden">
      {/* 头部和聊天区域保持不变（省略，与原代码相同） */}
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
            <div>
              <h2 className="text-lg font-bold text-white">{currentSession.name}</h2>
              <div className="flex items-center gap-1.5">
                <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500 animate-pulse' : 'bg-yellow-500'}`}></div>
                <p className="text-xs text-slate-400 text-center">{isConnected ? '在线' : '连接中...'}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 pb-32 space-y-6 custom-scrollbar">
          <div className="flex flex-col items-center">
            <div className="text-[10px] font-label uppercase tracking-[0.2em] text-on-surface-variant/40 py-2 border-y border-outline-variant/5 w-full text-center">
              会话已建立
            </div>
          </div>
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex gap-3 max-w-[90%] ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
            >
              <div
                className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center border ${
                  msg.role === 'user'
                    ? 'bg-secondary-container/20 border-secondary-container/30'
                    : 'bg-primary/20 border-primary/30'
                }`}
              >
                <span className="material-symbols-outlined text-[14px]">
                  {msg.role === 'user' ? 'person' : 'smart_toy'}
                </span>
              </div>
              <div
                className={`p-3 rounded-lg ${
                  msg.role === 'user'
                    ? 'bg-surface-container-highest rounded-tr-none border border-secondary-container/10'
                    : 'bg-surface-container rounded-tl-none border border-outline-variant/10'
                }`}
              >
                {String(msg.id).startsWith('thinking_') ? (
                  <div className="flex items-center gap-2 text-xs text-on-surface/90">
                    <div className="animate-spin w-3 h-3 border-2 border-primary/50 border-t-primary rounded-full"></div>
                    <span>正在思考...</span>
                  </div>
                ) : (
                  <p className="text-xs leading-relaxed text-on-surface/90 whitespace-pre-line">
                    {msg.content}
                  </p>
                )}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <div className="absolute bottom-8 left-0 right-0 px-6 flex justify-center pointer-events-none">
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
          <div className="p-3 rounded-l-none rounded-r-xl flex items-center gap-3 bg-black/20 border-r-2 border-orange-500">
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-cover bg-center border border-primary/30">
                <img
                  className="w-full h-full rounded-full object-cover"
                  src="https://api.dicebear.com/7.x/avataaars/svg?seed=default"
                  alt="AI助手"
                />
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border border-[#120a07]" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-semibold text-slate-200 truncate">AI助手</h4>
              <p className="text-[11px] text-slate-500 truncate">在线</p>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
};

export default ChatPage;