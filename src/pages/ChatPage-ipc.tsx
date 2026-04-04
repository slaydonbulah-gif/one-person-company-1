import { useState, useEffect, useRef } from 'react';

interface Message {
  id: number;
  role: 'user' | 'assistant' | 'system';
  name: string;
  content: string;
  time: string;
  avatar: string;
  color: string;
}

const ChatPageIPC: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: 'system',
      name: '系统',
      content: '欢迎使用一人公司AI助手！已连接到OpenClaw网关。',
      time: new Date().toLocaleTimeString(),
      avatar: '',
      color: 'gray'
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [connectionError, setConnectionError] = useState<string | null>(null);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // 检查Electron API是否可用
  const isElectron = typeof window !== 'undefined' && window.electronAPI;

  // 初始化连接状态
  useEffect(() => {
    if (isElectron) {
      // 在Electron中，假设连接总是可用的（通过主进程）
      setIsConnected(true);
      setConnectionError(null);
      
      // 添加连接成功消息
      setMessages(prev => [...prev, {
        id: prev.length + 1,
        role: 'system',
        name: '系统',
        content: '✅ 已连接到OpenClaw网关（通过Electron主进程）',
        time: new Date().toLocaleTimeString(),
        avatar: '',
        color: 'green'
      }]);
    } else {
      // 在浏览器中，显示警告
      setConnectionError('⚠️ 请在Electron应用中打开此页面');
      setIsConnected(false);
    }
  }, [isElectron]);

  // 自动滚动到底部
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async () => {
    if (!inputMessage.trim() || isLoading || !isConnected || !isElectron) {
      console.error('无法发送消息:', { 
        hasInput: !!inputMessage.trim(), 
        isLoading, 
        isConnected,
        isElectron 
      });
      return;
    }

    const userMsg: Message = {
      id: messages.length + 1,
      role: 'user',
      name: '你',
      content: inputMessage,
      time: new Date().toLocaleTimeString(),
      avatar: '',
      color: 'slate'
    };
    
    setMessages(prev => [...prev, userMsg]);
    setInputMessage('');
    setIsLoading(true);

    try {
      console.log('通过IPC发送消息:', inputMessage);
      
      // 通过Electron IPC发送消息到主进程
      const response = await window.electronAPI.sendAIMessage(inputMessage);
      
      console.log('收到IPC响应:', response);
      
      const assistantMsg: Message = {
        id: messages.length + 2,
        role: 'assistant',
        name: 'AI助手',
        content: response,
        time: new Date().toLocaleTimeString(),
        avatar: '',
        color: 'blue'
      };
      
      setMessages(prev => [...prev, assistantMsg]);
      
    } catch (error) {
      console.error('❌ 发送消息失败:', error);
      
      const errorMsg: Message = {
        id: messages.length + 2,
        role: 'system',
        name: '系统',
        content: `发送失败: ${error instanceof Error ? error.message : String(error)}`,
        time: new Date().toLocaleTimeString(),
        avatar: '',
        color: 'red'
      };
      
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const currentSession = { name: 'AI助手', avatar: '' };

  return (
    <div className="flex h-full w-full overflow-hidden">
      {/* 头部和聊天区域 */}
      <div className="flex-1 flex flex-col relative min-h-0 bg-black/20 backdrop-blur-sm">
        {/* 状态栏 */}
        <div className="py-2 px-4 border-b border-orange-500/10 bg-black/10 backdrop-blur-sm flex items-center justify-between">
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
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`}></div>
                <p className="text-xs text-slate-400">
                  {isConnected ? '已连接（通过Electron IPC）' : '未连接'}
                </p>
              </div>
            </div>
          </div>
          
          {connectionError && (
            <div className="text-sm text-red-400 bg-red-900/30 px-3 py-1 rounded">
              {connectionError}
            </div>
          )}
        </div>

        {/* 聊天消息区域 */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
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
                    : msg.role === 'assistant'
                    ? 'bg-primary/20 border-primary/30'
                    : 'bg-gray-800/20 border-gray-700/30'
                }`}
              >
                <span className="material-symbols-outlined text-[14px]">
                  {msg.role === 'user' ? 'person' : msg.role === 'assistant' ? 'smart_toy' : 'info'}
                </span>
              </div>
              <div
                className={`p-3 rounded-lg ${
                  msg.role === 'user'
                    ? 'bg-surface-container-highest rounded-tr-none border border-secondary-container/10'
                    : msg.role === 'assistant'
                    ? 'bg-surface-container rounded-tl-none border border-outline-variant/10'
                    : 'bg-gray-800/30 rounded-tl-none border border-gray-700/20'
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-semibold text-on-surface/70">{msg.name}</span>
                  <span className="text-[10px] text-on-surface-variant/50">{msg.time}</span>
                </div>
                <p className="text-sm leading-relaxed text-on-surface/90 whitespace-pre-line">
                  {msg.content}
                </p>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* 输入区域 */}
        <div className="absolute bottom-6 left-0 right-0 px-6 flex justify-center pointer-events-none">
          <div className="glass-input w-full max-w-3xl rounded-full flex items-center gap-1.5 pointer-events-auto shadow-[0_8px_32px_rgba(0,0,0,0.5)] py-1 px-2.5">
            <button className="p-1.5 text-slate-400 hover:text-primary transition-colors">
              <span className="material-symbols-outlined text-lg">attach_file</span>
            </button>
            <input
              className="flex-1 bg-transparent border-none text-slate-200 focus:ring-0 placeholder-slate-500 text-sm h-full py-1"
              placeholder={isConnected ? "输入消息..." : "等待连接..."}
              type="text"
              value={inputMessage}
              onChange={e => setInputMessage(e.target.value)}
              onKeyDown={handleKeyPress}
              disabled={!isConnected || isLoading}
            />
            <button
              onClick={sendMessage}
              disabled={!isConnected || isLoading || !inputMessage.trim()}
              className={`p-1.5 rounded-full transition-all flex items-center justify-center ${
                isConnected && !isLoading && inputMessage.trim()
                  ? 'bg-primary text-white hover:bg-primary/90 neon-glow'
                  : 'bg-gray-700 text-gray-400 cursor-not-allowed'
              }`}
            >
              {isLoading ? (
                <div className="flex items-center">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                </div>
              ) : (
                <span className="material-symbols-outlined text-lg">send</span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* 侧边栏 */}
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
              <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border border-[#120a07] ${isConnected ? 'bg-green-500' : 'bg-red-500'}`} />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-semibold text-slate-200 truncate">AI助手</h4>
              <p className="text-[11px] text-slate-500 truncate">
                {isConnected ? '已连接（Electron IPC）' : '未连接'}
              </p>
            </div>
          </div>
        </div>
        <div className="p-4 border-t border-orange-500/10 text-xs text-gray-500 text-center">
          使用Electron IPC + OpenClaw Node.js SDK
        </div>
      </aside>
    </div>
  );
};

export default ChatPageIPC;