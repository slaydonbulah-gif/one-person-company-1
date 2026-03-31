import { useState, useEffect, useRef, useMemo } from 'react';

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

interface ChatSession {
  id: string;
  type: 'private' | 'group';
  name: string;
  avatar?: string;
  members?: any[];
  lastMessage?: string;
  lastTime?: string;
}

interface ChatPageProps {
  selectedRoles: any[];
}

const ChatPage: React.FC<ChatPageProps> = ({ selectedRoles }) => {
  const sessions = useMemo(() => {
    const privateSessions: ChatSession[] = selectedRoles.map(role => ({
      id: `private-${role.id}`,
      type: 'private',
      name: role.name,
      avatar: role.avatar || role.image,
      lastMessage: '',
      lastTime: '',
    }));
    const groupSession: ChatSession = {
      id: 'group-all',
      type: 'group',
      name: '团队群聊',
      members: selectedRoles,
      lastMessage: '',
      lastTime: '',
    };
    return [groupSession, ...privateSessions];
  }, [selectedRoles]);

  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (sessions.length > 0 && !currentSessionId) {
      setCurrentSessionId(sessions[0]?.id);
    }
  }, [sessions, currentSessionId]);

  useEffect(() => {
    if (!currentSessionId) return;
    setMessages([]);
  }, [currentSessionId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = () => {
    if (!inputMessage.trim() || !currentSessionId) return;
    const currentSession = sessions.find(s => s.id === currentSessionId);
    if (!currentSession) return;

    const newUserMsg: Message = {
      id: messages.length + 1,
      role: 'user',
      name: '你',
      content: inputMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC5YlZ0lYg3TudyHsnIFgHctHFnLvFrlw0pXUgyzAHQTJFuPfCVW3ZA0EiAhJsLp0OYEmSLl3AN1Bw47-aTg8APrBCqxePXuDn3K15jd3hVeFxNPUiipdYxKPBZU-qzAdwOjOuqK9vWmuC6IMqCqfGXgqapDeaSrWFec31PRg_b8b1uvaYLHa3wYedARIoCCPTQPcWCGbd103Uuexfb5nSo3UFp49JGJ54wwLpf_7D-uL8DhtuCOw1REFh_A_RmLjsPmWs-hfwuFuw',
      color: 'slate',
    };
    setMessages(prev => [...prev, newUserMsg]);
    setInputMessage('');

    setTimeout(() => {
      if (currentSession.type === 'private') {
        const role = selectedRoles.find(r => `private-${r.id}` === currentSessionId);
        if (role) {
          const aiMsg: Message = {
            id: messages.length + 2,
            role: 'assistant',
            name: role.name,
            content: `收到你的消息：「${inputMessage}」。我正在处理，请稍候。`,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            avatar: role.avatar || role.image,
            color: 'primary',
            status: 'online',
          };
          setMessages(prev => [...prev, aiMsg]);
        }
      } else if (currentSession.type === 'group') {
        const members = currentSession.members || selectedRoles;
        const replyCount = Math.min(members.length, Math.floor(Math.random() * 3) + 1);
        const shuffled = [...members].sort(() => 0.5 - Math.random());
        const selectedMembers = shuffled.slice(0, replyCount);
        selectedMembers.forEach((member, idx) => {
          setTimeout(() => {
            const aiMsg: Message = {
              id: messages.length + 2 + idx,
              role: 'assistant',
              name: member.name,
              content: `【群聊】${member.name} 回复：收到消息「${inputMessage}」。`,
              time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              avatar: member.avatar || member.image,
              color: 'primary',
              status: 'online',
            };
            setMessages(prev => [...prev, aiMsg]);
          }, idx * 800);
        });
      }
    }, 500);
  };

  const currentSession = sessions.find(s => s.id === currentSessionId);

  return (
    <div className="flex h-full w-full overflow-hidden">
      {/* 左侧聊天区域 - 更浅的半透明背景 */}
      <div className="flex-1 flex flex-col relative min-h-0 bg-black/20 backdrop-blur-sm bg-gradient-to-b from-black/10 to-transparent">
        {/* 头部 - 居中，高度减半 */}
        <div className="py-2 px-4 border-b border-orange-500/10 bg-black/10 backdrop-blur-sm flex items-center justify-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-cover bg-center border border-primary/50">
              {currentSession?.type === 'group' ? (
                <div className="w-full h-full rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary">group</span>
                </div>
              ) : (
                <img
                  className="w-full h-full rounded-full object-cover"
                  src={currentSession?.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=default'}
                  alt={currentSession?.name}
                />
              )}
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">{currentSession?.name}</h2>
              <p className="text-xs text-slate-400 text-center">
                {currentSession?.type === 'group' ? `${currentSession.members?.length || 0} 位成员` : '在线'}
              </p>
            </div>
          </div>
        </div>

        {/* 消息列表 */}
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

        {/* 输入框 */}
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
            />
            <button
              onClick={sendMessage}
              className="bg-primary text-white p-1.5 rounded-full hover:bg-primary/90 transition-all neon-glow flex items-center justify-center"
            >
              <span className="material-symbols-outlined text-lg">send</span>
            </button>
          </div>
        </div>
      </div>

      {/* 右侧会话列表 - 无边框，左侧内边距归零，选中项向右延伸 */}
      <aside className="w-64 flex flex-col shrink-0 overflow-x-visible bg-transparent">
        <div className="p-5 border-b border-orange-500/10">
          <h3 className="text-sm font-bold text-slate-200 uppercase tracking-widest flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px] text-primary">chat</span>
            聊天列表
          </h3>
        </div>
        <div className="flex-1 overflow-y-auto flex flex-col gap-3 custom-scrollbar overflow-x-visible pl-0 pr-4">
          {sessions.map(session => (
            <div
              key={session.id}
              className={`
                p-3 rounded-l-none rounded-r-xl flex items-center gap-3 
                transition-all duration-200 cursor-pointer relative
                ${currentSessionId === session.id
                  ? `
                    bg-black/20 border-r-2 border-orange-500
                    shadow-[0_4px_12px_rgba(0,0,0,0.2)] 
                    translate-x-1 -mr-2 mr-2
                    before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 
                    before:w-1 before:h-8 before:bg-orange-500 before:rounded-r-full
                  `
                  : 'hover:bg-primary/10'
                }
              `}
              onClick={() => setCurrentSessionId(session.id)}
            >
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-cover bg-center border border-primary/30">
                  {session.type === 'group' ? (
                    <div className="w-full h-full rounded-full bg-primary/20 flex items-center justify-center">
                      <span className="material-symbols-outlined text-primary">group</span>
                    </div>
                  ) : (
                    <img
                      className="w-full h-full rounded-full object-cover"
                      src={session.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=default'}
                      alt={session.name}
                    />
                  )}
                </div>
                {session.type === 'private' && (
                  <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border border-[#120a07]" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-semibold text-slate-200 truncate">{session.name}</h4>
                <p className="text-[11px] text-slate-500 truncate">
                  {session.type === 'group' ? `${session.members?.length || 0} 位成员` : '私聊'}
                </p>
              </div>
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
};

export default ChatPage;