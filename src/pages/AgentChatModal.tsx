import React, { useState, useRef, useEffect } from 'react';
import { useConfigStore } from '../stores/configStore';
import { roleChatService, type ChatMessage } from '../services/role-chat-service';
import { type Role } from '../stores/roleStore';

interface AgentChatModalProps {
  agent: Role;
  onClose: () => void;
}

const AgentChatModal: React.FC<AgentChatModalProps> = ({ agent, onClose }) => {
  const { serviceUrl, authToken, models } = useConfigStore();
  const globalModel = models.find(m => m.isDefault)?.model || '';
  
  // 转换消息格式
  const [messages, setMessages] = useState<Array<{ 
    role: 'user' | 'agent', 
    content: string, 
    time: string 
  }>>([]);
  
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // 加载聊天历史
  useEffect(() => {
    const loadChatHistory = () => {
      const chatMessages = roleChatService.getRoleMessages(agent.id);
      
      if (chatMessages.length === 0) {
        // 如果没历史，显示欢迎消息
        setMessages([
          { role: 'agent', content: `你好，我是 ${agent.name}。${agent.description}。有什么我可以帮你的吗？`, time: new Date().toLocaleTimeString() }
        ]);
      } else {
        // 转换历史消息格式
        const formattedMessages = chatMessages.map(msg => ({
          role: msg.role === 'user' ? 'user' : 'agent',
          content: msg.content,
          time: new Date(msg.timestamp).toLocaleTimeString(),
        }));
        setMessages(formattedMessages);
      }
    };
    
    loadChatHistory();
  }, [agent.id]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMsg = {
      role: 'user' as const,
      content: inputValue,
      time: new Date().toLocaleTimeString(),
    };
    
    // 立即显示用户消息
    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsLoading(true);

    try {
      // 使用角色聊天服务发送消息
      const response = await roleChatService.sendMessage(agent, inputValue);
      
      // 添加AI回复
      const agentMsg = {
        role: 'agent' as const,
        content: response.content,
        time: new Date(response.timestamp).toLocaleTimeString(),
      };
      
      setMessages(prev => [...prev, agentMsg]);
    } catch (error) {
      console.error('调用角色聊天服务失败:', error);
      setMessages(prev => [...prev, { 
        role: 'agent', 
        content: '❌ 消息发送失败，请检查网络连接或稍后重试。', 
        time: new Date().toLocaleTimeString() 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/20 backdrop-blur-md">
      <div className="bg-[#231916]/80 backdrop-blur-sm w-full max-w-5xl max-h-[90vh] flex overflow-hidden rounded-xl border border-orange-500/20 shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
        {/* 左侧角色信息（与配置弹窗一致） */}
        <div className="w-72 border-r border-orange-500/10 flex flex-col items-center pt-12 p-6 bg-surface-container-low/80 overflow-y-auto">
          <div className="relative mb-6">
            <div className="w-32 h-32 rounded-full p-1 bg-gradient-to-tr from-[#ec5b13] to-secondary-container">
              <img
                alt="Agent Profile"
                className="w-full h-full rounded-full object-cover"
                src={agent.avatar || agent.image || 'https://api.dicebear.com/7.x/avataaars/svg?seed=default'}
              />
            </div>
            <div className="absolute bottom-1 right-1 bg-secondary-container text-on-secondary px-2 py-0.5 rounded text-[10px] font-bold tracking-tighter uppercase flex items-center gap-1 shadow-[0_0_10px_rgba(0,241,254,0.5)]">
              <span className="w-1.5 h-1.5 rounded-full bg-on-secondary animate-pulse"></span>
              ACTIVE
            </div>
          </div>
          <h3 className="text-xl font-headline font-bold text-on-surface mb-1">{agent.name}</h3>
          <p className="text-xs text-secondary font-headline tracking-widest mb-8">NEURAL AGENT MODEL</p>
          <div className="w-full space-y-4">
            <div className="p-3 bg-surface-container-lowest/80 rounded border-b border-orange-500/20">
              <p className="text-[10px] text-orange-200/40 uppercase font-headline mb-1">Status Protocol</p>
              <p className="text-sm font-medium text-on-surface">系统同步率: 98.4%</p>
            </div>
            <div className="p-3 bg-surface-container-lowest/80 rounded border-b border-orange-500/20">
              <p className="text-[10px] text-orange-200/40 uppercase font-headline mb-1">Operational Area</p>
              <p className="text-sm font-medium text-on-surface">第六轨道安全区</p>
            </div>
            <div className="p-3 bg-surface-container-lowest/80 rounded border-b border-orange-500/20">
              <p className="text-[10px] text-orange-200/40 uppercase font-headline mb-1">Core Encryption</p>
              <p className="text-xs font-mono text-secondary-fixed-dim truncate">SHA-256: 8f92-xe21-99pl</p>
            </div>
          </div>
          <button className="mt-auto flex items-center gap-2 text-error text-xs font-headline uppercase tracking-widest hover:text-error/80 transition-colors" onClick={onClose}>
            <span className="material-symbols-outlined text-sm">cancel</span> 关闭对话
          </button>
        </div>

        {/* 聊天区域 */}
        <div className="flex-1 flex flex-col bg-surface-dim/60 backdrop-blur-sm">
          {/* 头部 - 增高至 h-20 */}
          <div className="h-20 flex items-center justify-between px-8 border-b border-orange-500/10">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>forum</span>
              <h2 className="font-headline text-lg font-bold tracking-tight text-on-surface">智能体对话中心</h2>
            </div>
            <button onClick={onClose} className="text-orange-200/40 hover:text-on-surface transition-colors">
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>

          {/* 消息列表 - 适当调整最小高度以保持整体外框协调 */}
          <div className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar min-h-[530px]">
            <div className="flex justify-center">
              <span className="px-4 py-1 rounded-full bg-surface-container-highest/30 text-[10px] text-orange-200/40 font-headline uppercase tracking-[0.2em] border border-outline-variant/10">
                建立安全神经链路 [OK]
              </span>
            </div>
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                <div className={`max-w-[80%] ${msg.role === 'user' ? 'bg-surface-container-highest/80 rounded-tr-none' : 'bg-surface-container-low/80 border border-outline-variant/20 rounded-tl-none'} px-4 py-3 rounded-xl text-sm leading-relaxed text-on-surface shadow-lg backdrop-blur-sm`}>
                  {msg.code ? (
                    <div className="bg-surface-container-lowest/80 rounded-lg overflow-hidden border border-outline-variant/30 font-mono text-xs">
                      <div className="flex items-center justify-between px-3 py-1.5 bg-surface-container/80 text-orange-200/40 border-b border-outline-variant/30">
                        <span>代码块</span>
                        <span className="material-symbols-outlined text-sm">content_copy</span>
                      </div>
                      <div className="p-4 leading-6 whitespace-pre-wrap">{msg.content}</div>
                    </div>
                  ) : (
                    msg.content
                  )}
                </div>
                <span className={`mt-2 text-[10px] font-headline text-orange-200/30 uppercase ${msg.role === 'user' ? 'text-right' : ''}`}>
                  {msg.time} · {msg.role === 'user' ? 'USER_COMMAND' : 'AGENT_RESPONSE'}
                </span>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* 输入框区域 - 紧凑设计 */}
          <div className="p-4 bg-surface-container-low/80 border-t border-orange-500/10 backdrop-blur-sm">
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-primary-container/20 to-secondary-container/20 rounded blur opacity-30 group-focus-within:opacity-100 transition duration-500"></div>
              <div className="relative flex items-center bg-surface-container-lowest/80 rounded-lg border border-outline-variant/40 overflow-hidden">
                <div className="pl-4 flex items-center text-primary">
                  <span className="material-symbols-outlined text-xl">terminal</span>
                </div>
                <input
                  className="flex-1 bg-transparent border-none focus:ring-0 text-on-surface placeholder-orange-200/20 py-3 px-4 font-body text-sm"
                  placeholder="键入指令或对话内容..."
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                  disabled={isLoading}
                />
                <div className="pr-3 flex items-center gap-3">
                  <button className="text-orange-200/40 hover:text-on-surface transition-colors">
                    <span className="material-symbols-outlined">attach_file</span>
                  </button>
                  <button
                    onClick={sendMessage}
                    disabled={isLoading}
                    className="bg-[#ec5b13] hover:bg-primary-container text-white font-headline font-bold px-5 py-1.5 rounded flex items-center gap-2 transition-all active:scale-95 text-xs tracking-widest disabled:opacity-50"
                  >
                    发送
                    <span className="material-symbols-outlined text-sm">send</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgentChatModal;