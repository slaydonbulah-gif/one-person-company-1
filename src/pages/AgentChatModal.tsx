import React, { useState } from 'react';

interface AgentChatModalProps {
  agent: any;
  onClose: () => void;
}

const AgentChatModal: React.FC<AgentChatModalProps> = ({ agent, onClose }) => {
  const [messages, setMessages] = useState([
    { role: 'user', content: '你好，X-99。请检查当前加密通道的稳定性，并提取最近的系统错误日志。', time: '14:22:01' },
    { role: 'agent', content: '明白。正在扫描加密通道... 通道稳定性处于 99.8% 的高位运行。正在检索异常日志快照。', time: '14:22:15' },
    { role: 'agent', code: true, content: `def check_security_leak(protocol_id):
    status = neural_api.get_ping(protocol_id)
    if status == 'CRITICAL':
        return "EXFILTRATION_DETECTED"`, time: '14:22:15' },
    { role: 'agent', content: '如上所示，检测到一个二级权限提升尝试。我已经根据 CyberClaw 协议自动将其隔离。', time: '14:22:15' },
    { role: 'user', content: '很好，继续执行隔离。如果尝试持续超过 5 次，请立即触发核心协议锁定。', time: '14:24:45' },
  ]);
  const [inputValue, setInputValue] = useState('');

  const sendMessage = () => {
    if (!inputValue.trim()) return;
    const newUserMsg = { role: 'user', content: inputValue, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    setMessages([...messages, newUserMsg]);
    setInputValue('');
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'agent', content: '收到指令，正在执行...', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
    }, 500);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-6 bg-black/20 backdrop-blur-md">
      <div className="bg-[#231916]/80 backdrop-blur-sm w-full max-w-5xl h-[700px] flex overflow-hidden rounded-xl border border-orange-500/20 shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
        {/* 左侧角色信息 */}
        <div className="w-72 border-r border-orange-500/10 flex flex-col items-center pt-12 p-6 bg-surface-container-low/80">
          <div className="relative mb-6">
            <div className="w-32 h-32 rounded-full p-1 bg-gradient-to-tr from-[#ec5b13] to-secondary-container">
              <img
                alt="Agent Profile"
                className="w-full h-full rounded-full object-cover"
                src={agent.avatar || agent.image || 'https://lh3.googleusercontent.com/aida-public/AB6AXuA7VTQp8gXJaRy716rskk_hPWJQB0DWgK-4Ek2pKG1wq83T6NGr1A1bnbUPKRzXjbZ1RSvmcJAnaUoLgobO8fv2DCpHL5yyYVM73wFv0Jo1n8OeiL9BHQl15C5LjRE8vV1Tb8UGUds5RS1a-5Rev8HLaLdtfYkFGxeL2I2xb87iV3jq37GNko_HPAflNrEzUmP8is35buNccHenqqyAjqRMj4TxgXH-YHlOe6Oho14Od8HKEth8O87xRbENUJmd_Ym0i8XimFf7fQ'}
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
          <div className="h-16 flex items-center justify-between px-8 border-b border-orange-500/10">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>forum</span>
              <h2 className="font-headline text-lg font-bold tracking-tight text-on-surface">智能体对话中心</h2>
            </div>
            <button onClick={onClose} className="text-orange-200/40 hover:text-on-surface transition-colors">
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar">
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
                        <span>error_log_0x22.py</span>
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
          </div>
          <div className="p-6 bg-surface-container-low/80 border-t border-orange-500/10 backdrop-blur-sm">
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-primary-container/20 to-secondary-container/20 rounded blur opacity-30 group-focus-within:opacity-100 transition duration-500"></div>
              <div className="relative flex items-center bg-surface-container-lowest/80 rounded-lg border border-outline-variant/40 overflow-hidden">
                <div className="pl-4 flex items-center text-primary">
                  <span className="material-symbols-outlined text-xl">terminal</span>
                </div>
                <input
                  className="flex-1 bg-transparent border-none focus:ring-0 text-on-surface placeholder-orange-200/20 py-4 px-4 font-body text-sm"
                  placeholder="键入指令或对话内容..."
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                />
                <div className="pr-3 flex items-center gap-3">
                  <button className="text-orange-200/40 hover:text-on-surface transition-colors">
                    <span className="material-symbols-outlined">attach_file</span>
                  </button>
                  <button
                    onClick={sendMessage}
                    className="bg-[#ec5b13] hover:bg-primary-container text-white font-headline font-bold px-6 py-2 rounded flex items-center gap-2 transition-all active:scale-95 text-xs tracking-widest"
                  >
                    发送
                    <span className="material-symbols-outlined text-sm">send</span>
                  </button>
                </div>
              </div>
            </div>
            <div className="flex justify-between items-center mt-3 px-1">
              <div className="flex gap-4">
                <span className="text-[9px] font-headline text-orange-200/20 uppercase tracking-tighter">Latency: 24ms</span>
                <span className="text-[9px] font-headline text-orange-200/20 uppercase tracking-tighter">Encoding: UTF-8</span>
              </div>
              <span className="text-[9px] font-headline text-orange-200/20 uppercase tracking-tighter">SECURE CHANNEL ACTIVE [TLS 1.3]</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgentChatModal;