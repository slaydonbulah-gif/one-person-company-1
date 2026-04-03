import React, { useState, useEffect } from 'react';

interface Message {
  id: string;
  content: string;
  sender: string;
  role?: string;
  timestamp: string;
  avatar: string;
  color: string;
}

interface Character {
  id: string;
  name: string;
  role: string;
  avatar: string;
  color: string;
  status: 'online' | 'offline';
}

const ChatWindow: React.FC = () => {
  const [inputMessage, setInputMessage] = useState('');
  
  // 初始消息数据（基于ltdhk.html）
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: 'What is the status of the project? We need to ensure the timeline is still on track for the Q3 release.',
      sender: 'CEO',
      role: 'CEO',
      timestamp: '10:42 AM',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCesFaEGmQzqd0dwRc46IJHO8fl6yyAGdOa3uFk5nY-GerpZgAegtrjYNkGvT9iZNt4taFXhblA15jgUELY5zP-7ew5gv9m5zyvzdnuhHbbeAHMku50aI_OzQ7I3cJJWBDiNhRJA-9Wt88e70_lqLkN6njt23IfQGy76FhiLgtWuRA3iKFTQLZ2lAniXu9R6cS_4yNBBdyYQKYuEd-Btwj6t6c6eVujQx-fGMHfpDbY1tSS3d5Fdn047tN84g6yZ2b8Xk_DiDa2mos',
      color: 'purple'
    },
    {
      id: '2',
      content: 'The backend API is complete. Moving to frontend integration. All core endpoints are tested and passing.',
      sender: 'Developer Agent',
      role: 'Developer Agent',
      timestamp: '10:43 AM',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDUlr5dwTVF8B0HJPkcOqwy40x6mqgvwMsmntrB-Be319Ioz8bcg5uee6qYeOwLoIMB2_JzQDx8cVcwBnaEEzLo5RkGLYEblwtQAiuJrrRh-bLe1ZY--NyVa4VlWYBbMeukvmvolOzpai8P2VlE2ibg5PNf88yeptO422BjE54GZFLpFBu_PtaGyx788xvPii_KiSOufMJef9nzc7NXrfrBV_g9w3nuC-TEKq-GOqHlFIWpwESEpluQrGyG8_FrfhEsCqjBj5AdZAk',
      color: 'blue'
    },
    {
      id: '3',
      content: 'I can help with the frontend framework selection. Should we use React or Vue based on the current team expertise?',
      sender: 'AI Assistant',
      role: 'AI Assistant',
      timestamp: '10:44 AM',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCOtLNa7yYTaIUX9_BtSRC2aKjIZXyr0WbNufa-j9iq9ZBTZ7CT506WbofgMvOlJfoSHliwEXKGbq7bEjrYaAXnDzfrsXyRjsid5dS5mEogcg1YzYP7QK_XoQrtlldFp51t0k4pQ6ZGtLvfPOxQhSJ2-EjXomQ232Yp4iyPa66cXtA5Be_pXYP6GQs-nq4ahd5v65GBkY-KroqNT2Pe9xNVblAsHLq8sdraoZLjyCvh1F7xaXEeLnfkyWjnoMNQQxVIRNLs_jJzOv8',
      color: 'primary'
    },
    {
      id: '4',
      content: "Let's go with React for its extensive ecosystem and component reusability.",
      sender: 'You',
      role: 'You',
      timestamp: '10:45 AM',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC5YlZ0lYg3TudyHsnIFgHctHFnLvFrlw0pXUgyzAHQTJFuPfCVW3ZA0EiAhJsLp0OYEmSLl3AN1Bw47-aTg8APrBCqxePXuDn3K15jd3hVeFxNPUiipdYxKPBZU-qzAdwOjOuqK9vWmuC6IMqCqfGXgqapDeaSrWFec31PRg_b8b1uvaYLHa3wYedARIoCCPTQPcWCGbd103Uuexfb5nSo3UFp49JGJ54wwLpf_7D-uL8DhtuCOw1REFh_A_RmLjsPmWs-hfwuFuw',
      color: 'primary'
    }
  ]);

  // 角色数据（基于ltdhk.html）
  const [characters, setCharacters] = useState<Character[]>([
    {
      id: '1',
      name: 'CEO',
      role: 'Project Direction & Strategy',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCeckKM8BUPmPz723uI1WHdy7CgrB12xcb5_LQD3bknoNpP-0nwHTfNqcu9OL2AJ8Vrlx-wK4AMo8nuhl9k7x2RJqn4whock_PsYWwah9wDnEM8NEd6yusnYzz1-oUJsLN6TFAgLNjymuX-gqLvqjhtSXQbDt9yqro02pnXMGi1sJW1dkLKw-LrbEJp1q6SReSkc1egyxKV602IKrDv5_r2skuA4e5ALTheEsxkehNDXWVq92OsonzcCN_cpKfKX8sGNZJ27Qk2U24',
      color: 'purple',
      status: 'online'
    },
    {
      id: '2',
      name: 'Developer Agent',
      role: 'Backend & Infrastructure',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCECO09igvWSe8E_W2xKb0U3vBRgzmESNjckXMa6r14qsJpWik6r-WD6bM86EtKn_Mc7NzANpslI00xbOXgQ7vW54-uRZvqgY_Hp9ZB-g5FxgP780fszI5-1aJ63GuJ6pNx-NezxWRO53yFarBoOosifTLB_mNQCm2PAOPkCB8kokt-vf210-Ok5FGomoNTbZ6ZAVgAfSPaJK70SinfTm99yyL8jsdZl24recIrTxii99iKV-uoooxq9Z1T-MG-mWax4eoU5nnNcfs',
      color: 'blue',
      status: 'online'
    },
    {
      id: '3',
      name: 'AI Assistant',
      role: 'General Support & Guidance',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBJrc0oeyO-lICnl3IR7nnrzuwYJUO6cI1PgwgNz82tSOmznk7nOjYBRklVZ1y_QqEj4VDqg-ECStb1yN_tDR2r1MoWxeDz4uJZQi4B6EfGx8QVfQQb_gK2CrL-UPI-unUc8kQvheaaL_exoesM4OMfH0NPVbOwAJrQMP4z6ZGkE0WkfixL3Y9k6T3-4v_RDLPn5KC268g1BSzDB-zyb4Pqndyg7V4ezvrroS09KSROwXsyB2o5c3ZW-Elk1cGq9Mr5VPWY8qCBR2E',
      color: 'primary',
      status: 'online'
    },
    {
      id: '4',
      name: 'UI Designer',
      role: 'Offline',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD1A128Oi13dFEo1pODEy-Azj_NFx2uZjPwEQZ86ocDkexnZe56_DlO-e5kwOp_Skbh42wMopmlYLsgw_CFgr1TR2pcqhiKlHoZ97amRv68oyLQXcK_2pb8WTDREWQDF06jgbA9WyrYVortfeBECl8F7Qk2UzQOrAuIm8e9BCffnkVoDJzWDH3euChxltfbXm_HbcYHxJXkHRem7YeR-4QIaFYY5cQAgv_B9qylc342ZbKefxFC1m_TqjGitjQi2ZK9TVKkB_jau4E',
      color: 'slate',
      status: 'offline'
    }
  ]);

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;
    
    const newMessage: Message = {
      id: Date.now().toString(),
      content: inputMessage,
      sender: 'You',
      role: 'You',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC5YlZ0lYg3TudyHsnIFgHctHFnLvFrlw0pXUgyzAHQTJFuPfCVW3ZA0EiAhJsLp0OYEmSLl3AN1Bw47-aTg8APrBCqxePXuDn3K15jd3hVeFxNPUiipdYxKPBZU-qzAdwOjOuqK9vWmuC6IMqCqfGXgqapDeaSrWFec31PRg_b8b1uvaYLHa3wYedARIoCCPTQPcWCGbd103Uuexfb5nSo3UFp49JGJ54wwLpf_7D-uL8DhtuCOw1REFh_A_RmLjsPmWs-hfwuFuw',
      color: 'primary'
    };
    
    setMessages([...messages, newMessage]);
    setInputMessage('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // 颜色类映射
  const colorClasses: Record<string, string> = {
    purple: 'text-purple-400 border-purple-500',
    blue: 'text-blue-400 border-blue-500', 
    primary: 'text-primary border-primary',
    slate: 'text-slate-400 border-slate-500'
  };

  // 嵌入式聊天界面 - 基于ltdhk.html布局，不包含背景
  return (
    <div className="w-full h-full bg-transparent flex flex-col overflow-hidden">
      {/* Top Navigation Bar */}
      <header className="glass-panel flex items-center justify-between px-6 py-4 z-10 sticky top-0">
        <div className="flex items-center gap-3">
          <div className="text-primary">
            <span className="material-symbols-outlined text-3xl">smart_toy</span>
          </div>
          <h1 className="text-xl font-bold tracking-wide">OpenClaw AI</h1>
        </div>
        <div className="flex items-center gap-6">
          <button className="text-slate-300 hover:text-primary transition-colors text-sm font-medium">
            Session Details
          </button>
          <button className="text-primary font-bold text-sm border-b-2 border-primary pb-1">
            Characters
          </button>
          <button className="p-2 rounded-full glass-panel hover:bg-primary/20 transition-colors flex items-center justify-center">
            <span className="material-symbols-outlined text-[20px]">settings</span>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex overflow-hidden">
        {/* Chat Area */}
        <div className="flex-1 flex flex-col relative">
          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto scrollbar-hide p-6 pb-32 flex flex-col gap-6 max-w-4xl mx-auto w-full">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex items-end gap-4 ${message.sender === 'You' ? 'justify-end' : ''}`}
              >
                {message.sender !== 'You' && (
                  <div className="w-10 h-10 rounded-full bg-cover bg-center border relative flex-shrink-0" 
                       style={{ 
                         borderColor: `var(--color-${message.color}-500, rgba(236,91,19,0.5))`,
                         backgroundImage: `url('${message.avatar}')` 
                       }}>
                    <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border border-[#120a07]"></div>
                  </div>
                )}
                
                <div className={`flex flex-col gap-1 items-${message.sender === 'You' ? 'end' : 'start'} max-w-[70%]`}>
                  <div className="flex items-baseline gap-2 px-1">
                    {message.sender !== 'You' && (
                      <span className={`text-${message.color}-400 text-xs font-bold uppercase tracking-wider`}>
                        {message.role}
                      </span>
                    )}
                    <span className="text-slate-500 text-[10px]">{message.timestamp}</span>
                    {message.sender === 'You' && (
                      <span className="text-slate-300 text-xs font-bold uppercase tracking-wider">You</span>
                    )}
                  </div>
                  <div className={`
                    ${message.sender === 'You' 
                      ? 'bg-primary/80 backdrop-blur-md rounded-2xl rounded-br-none text-white shadow-[0_0_15px_rgba(236,91,19,0.3)]' 
                      : 'glass-panel rounded-2xl rounded-bl-none border border-slate-500/30'} 
                    px-5 py-3 text-sm leading-relaxed
                  `}>
                    {message.content}
                  </div>
                </div>
                
                {message.sender === 'You' && (
                  <div className="w-10 h-10 rounded-full bg-cover bg-center border border-slate-500/50 flex-shrink-0" 
                       style={{ backgroundImage: `url('${message.avatar}')` }}></div>
                )}
              </div>
            ))}
          </div>

          {/* Floating Input Area */}
          <div className="absolute bottom-6 left-0 right-0 px-6 flex justify-center pointer-events-none">
            <div className="glass-input w-full max-w-3xl rounded-full p-2 flex items-center gap-3 pointer-events-auto shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
              <button className="p-3 text-slate-400 hover:text-primary transition-colors">
                <span className="material-symbols-outlined">attach_file</span>
              </button>
              <input 
                className="flex-1 bg-transparent border-none text-slate-200 focus:ring-0 placeholder-slate-500 text-sm h-full py-3"
                placeholder="Type your message..."
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
              />
              <button 
                className="bg-primary text-white p-3 rounded-full hover:bg-primary/90 transition-all neon-glow flex items-center justify-center"
                onClick={handleSendMessage}
              >
                <span className="material-symbols-outlined">send</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Sidebar (Characters) */}
        <aside className="w-80 glass-panel border-l border-primary/20 border-t-0 border-b-0 border-r-0 flex flex-col shrink-0">
          <div className="p-5 border-b border-primary/10">
            <h3 className="text-sm font-bold text-slate-200 uppercase tracking-widest flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px] text-primary">group</span>
              Active Characters
            </h3>
          </div>
          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
            {characters.map((character) => (
              <div 
                key={character.id}
                className={`glass-panel p-3 rounded-xl flex items-center gap-3 hover:bg-primary/10 transition-colors cursor-pointer group border-${character.color}-500/20 ${character.status === 'offline' ? 'opacity-60 hover:opacity-100' : ''}`}
              >
                <div className="relative">
                  <div 
                    className={`w-10 h-10 rounded-full bg-cover bg-center border group-hover:border-${character.color}-500 transition-colors ${character.status === 'offline' ? 'grayscale' : ''}`}
                    style={{ 
                      borderColor: `var(--color-${character.color}-500, rgba(236,91,19,0.5))`,
                      backgroundImage: `url('${character.avatar}')`
                    }}
                  ></div>
                  <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border border-[#120a07] ${character.status === 'online' ? 'bg-green-500' : 'bg-slate-500'}`}></div>
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className={`text-sm font-semibold truncate group-hover:text-${character.color}-400 transition-colors ${character.status === 'offline' ? 'text-slate-400' : 'text-slate-200'}`}>
                    {character.name}
                  </h4>
                  <p className="text-[11px] text-slate-500 truncate">{character.role}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="p-4 border-t border-primary/10">
            <button className="w-full py-2.5 rounded-lg border border-primary/30 text-primary text-sm font-medium hover:bg-primary/10 transition-colors flex items-center justify-center gap-2">
              <span className="material-symbols-outlined text-[18px]">add</span>
              Add Character
            </button>
          </div>
        </aside>
      </main>
    </div>
  );
};

export default ChatWindow;