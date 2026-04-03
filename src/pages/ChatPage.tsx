import { useState, useEffect, useRef } from 'react';
import { useConfigStore } from '../stores/configStore';

interface Message {
  id: number;
  role: 'user' | 'assistant';
  name: string;
  content: string;
  time: string;
  avatar: string;
  color: string;
  status?: 'online' | 'offline';
}

const ChatPage: React.FC<{ selectedRoles?: any[] }> = () => {
  const { authToken } = useConfigStore();
  const wsRef = useRef<WebSocket | null>(null);
  const [isWsReady, setIsWsReady] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const currentSession = { name: 'AI助手', type: 'private', avatar: '' };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

useEffect(() => {
  const ws = new WebSocket('ws://127.0.0.1:18790');
  ws.onopen = () => {
    console.log('WebSocket 已连接');
  };
  ws.onmessage = (event) => {
    const data = JSON.parse(event.data);
    console.log('收到消息:', data);
    
    // 处理挑战事件
    if (data.type === 'event' && data.event === 'connect.challenge') {
      const challenge = data.payload.challenge;
      // 简单响应：将 challenge 原样返回（或根据需求计算签名）
      const response = { type: 'res', id: 'handshake', ok: true, response: { challenge } };
      ws.send(JSON.stringify(response));
      return;
    }
    
    // 处理握手响应
    if (data.type === 'res' && data.id === 'handshake') {
      if (data.ok) {
        console.log('握手成功');
        setIsWsReady(true);
      } else {
        console.error('握手失败:', data.error);
      }
    }
    
    // 处理 AI 回复
    if (data.type === 'event' && data.event === 'agent') {
      const reply = data.data?.text || '';
      // 添加回复消息
    }
  };
    ws.onerror = (err) => console.error('WebSocket 错误:', err);
    ws.onclose = () => setIsWsReady(false);
    wsRef.current = ws;
    return () => ws.close();
  }, [authToken]);

  const sendMessage = () => {
    if (!inputMessage.trim() || isLoading) return;
    if (!wsRef.current || wsRef.current.readyState !== WebSocket.OPEN) {
      console.error('WebSocket 未就绪');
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

    const request = {
      type: 'req',
      id: 'msg-' + Date.now(),
      method: 'chat.send',
      params: { text: inputMessage }
    };
    wsRef.current.send(JSON.stringify(request));
  };

  return (
    <div className="flex h-full w-full overflow-hidden">
      <div className="flex-1 flex flex-col relative min-h-0 bg-black/20 backdrop-blur-sm bg-gradient-to-b from-black/10 to-transparent">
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
              <p className="text-xs text-slate-400 text-center">在线</p>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6 font-body custom-scrollbar">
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
                <p className="text-xs leading-relaxed text-on-surface/90 whitespace-pre-line">
                  {msg.content}
                </p>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <div className="absolute bottom-6 left-0 right-0 px-6 flex justify-center pointer-events-none">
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