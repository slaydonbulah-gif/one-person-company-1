import React from 'react';

interface AgentConfigModalProps {
  agent: any;
  onClose: () => void;
  onFire: () => void;
}

const AgentConfigModal: React.FC<AgentConfigModalProps> = ({ agent, onClose, onFire }) => {
  const skills = [
    { name: 'Python 解释器', version: 'v3.10 Runtime', icon: 'terminal' },
    { name: '全网实时爬虫', version: 'High-Speed Proxy', icon: 'travel_explore' },
    { name: 'SQL 自动生成', version: 'Query Engine', icon: 'database' },
  ];

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-6 bg-black/20 backdrop-blur-md">
      <div className="bg-[#231916]/80 backdrop-blur-sm w-full max-w-5xl rounded-xl border border-orange-500/20 shadow-[0_20px_50px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col max-h-[90vh]">
        {/* 顶部装饰条 */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent"></div>

        <div className="flex flex-1 overflow-hidden">
          {/* 左侧角色信息 */}
          <div className="w-72 border-r border-orange-500/10 flex flex-col items-center pt-12 p-6 bg-surface-container-low/80">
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

          {/* 中间配置选项 */}
          <div className="flex-1 overflow-y-auto p-8 custom-scrollbar bg-surface-dim/40">
            <div className="space-y-10">
              <section>
                <h3 className="text-xs font-headline font-bold tracking-[0.2em] text-on-surface-variant uppercase mb-4 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-primary"></span> 模型选择 (MODEL)
                </h3>
                <div className="relative">
                  <select className="w-full bg-surface-container-highest/50 border border-outline-variant text-on-surface text-sm font-bold py-3 px-4 appearance-none focus:ring-1 focus:ring-primary focus:outline-none transition-all">
                    <option>GPT-4o (核心内核)</option>
                    <option>Claude 3.5 Sonnet (逻辑增强)</option>
                    <option>DeepSeek-V3 (极速响应)</option>
                    <option>Local Llama (私有部署)</option>
                  </select>
                  <span className="material-symbols-outlined absolute right-4 top-3 text-lg pointer-events-none text-primary">expand_more</span>
                </div>
              </section>

              <section>
                <h3 className="text-xs font-headline font-bold tracking-[0.2em] text-on-surface-variant uppercase mb-4 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-primary"></span> 响应风格 (STYLE)
                </h3>
                <div className="flex border border-outline-variant p-1 bg-surface-container-low rounded-lg">
                  <button className="flex-1 py-2 text-xs font-bold bg-primary text-surface rounded shadow-lg transition-all">精简模式</button>
                  <button className="flex-1 py-2 text-xs font-bold text-on-surface-variant hover:text-on-surface transition-colors">均衡模式</button>
                  <button className="flex-1 py-2 text-xs font-bold text-on-surface-variant hover:text-on-surface transition-colors">详细模式</button>
                </div>
              </section>

              <section className="space-y-8">
                <div className="space-y-4">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-headline font-bold tracking-widest text-on-surface uppercase">MEMORY DEPTH (记忆深度)</span>
                    <span className="text-xs font-mono text-primary font-bold">128K TOKEN</span>
                  </div>
                  <div className="h-1.5 w-full bg-surface-container-highest relative rounded-full">
                    <div className="absolute top-0 left-0 h-full bg-primary shadow-[0_0_15px_rgba(245,97,27,0.5)] rounded-full" style={{ width: '60%' }}></div>
                    <div className="absolute top-1/2 left-[60%] -ml-2 w-4 h-4 bg-on-surface border-2 border-primary rounded-full transform -translate-y-1/2 cursor-pointer shadow-lg"></div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-headline font-bold tracking-widest text-on-surface uppercase">Creativity (创造力)</span>
                    <span className="text-xs font-mono text-primary font-bold">82%</span>
                  </div>
                  <div className="h-1.5 w-full bg-surface-container-highest relative rounded-full">
                    <div className="absolute top-0 left-0 h-full bg-primary shadow-[0_0_15px_rgba(245,97,27,0.5)] rounded-full" style={{ width: '82%' }}></div>
                    <div className="absolute top-1/2 left-[82%] -ml-2 w-4 h-4 bg-on-surface border-2 border-primary rounded-full transform -translate-y-1/2"></div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-headline font-bold tracking-widest text-on-surface uppercase">Logic (逻辑)</span>
                    <span className="text-xs font-mono text-secondary-container font-bold">96%</span>
                  </div>
                  <div className="h-1.5 w-full bg-surface-container-highest relative rounded-full">
                    <div className="absolute top-0 left-0 h-full bg-secondary-container shadow-[0_0_15px_rgba(0,241,254,0.3)] rounded-full" style={{ width: '96%' }}></div>
                    <div className="absolute top-1/2 left-[96%] -ml-2 w-4 h-4 bg-on-surface border-2 border-secondary-container rounded-full transform -translate-y-1/2"></div>
                  </div>
                </div>
              </section>
            </div>
          </div>

          {/* 右侧技能列表 */}
          <div className="w-72 border-l border-orange-500/10 flex flex-col p-6 bg-surface-container-low/80">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xs font-headline font-bold tracking-[0.2em] text-on-surface-variant uppercase flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-secondary-container"></span> 已拥有的技能 (OWNED SKILLS)
              </h3>
              <span className="text-[10px] font-mono text-secondary-container/70">{skills.length}/8</span>
            </div>
            <div className="flex-1 space-y-4 overflow-y-auto custom-scrollbar pr-2 mb-6">
              {skills.map((skill, idx) => (
                <div key={idx} className="bg-surface-container-highest/30 border border-outline-variant/30 p-3 flex items-center gap-3 relative group hover:bg-surface-container-highest transition-colors">
                  <div className="w-10 h-10 bg-secondary-container/10 border border-secondary-container/30 flex items-center justify-center">
                    <span className="material-symbols-outlined text-secondary-container text-xl">{skill.icon}</span>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold">{skill.name}</h4>
                    <p className="text-[9px] text-on-surface-variant uppercase font-mono">{skill.version}</p>
                  </div>
                  <button className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="material-symbols-outlined text-sm text-on-surface-variant hover:text-error transition-colors">close</span>
                  </button>
                </div>
              ))}
              <button className="w-full py-6 border-2 border-dashed border-outline-variant/40 rounded flex flex-col items-center justify-center gap-2 text-on-surface-variant hover:text-primary hover:border-primary/50 hover:bg-primary/5 transition-all">
                <span className="material-symbols-outlined text-2xl">add_circle</span>
                <span className="text-[10px] font-headline font-bold tracking-widest uppercase">安装新技能</span>
              </button>
            </div>
            <div className="mt-auto pt-6 border-t border-outline-variant/20">
              <button
                onClick={() => {
                  if (window.confirm(`确定要解雇 ${agent.name} 吗？此操作不可恢复。`)) {
                    onFire();
                    onClose();
                  }
                }}
                className="w-full py-4 bg-error/10 border border-error/50 text-error hover:bg-error hover:text-on-primary transition-all group flex items-center justify-center gap-3 shadow-[0_0_20px_rgba(255,180,171,0.1)]"
              >
                <span className="material-symbols-outlined font-bold text-lg group-hover:animate-pulse">warning</span>
                <span className="text-xs font-headline font-black tracking-[0.2em] uppercase">强制终止 / 销毁 (FIRE)</span>
              </button>
            </div>
          </div>
        </div>

        <div className="p-6 bg-surface-container-low/80 border-t border-outline-variant/20 flex justify-between items-center">
          <div className="flex items-center gap-3 text-on-surface-variant">
            <span className="material-symbols-outlined text-sm">info</span>
            <span className="text-[10px] font-mono tracking-tighter">更改将在重新部署后生效。序列 ID: BEND_ARC_772</span>
          </div>
          <div className="flex gap-4">
            <button onClick={onClose} className="px-6 py-2 border border-outline-variant text-on-surface-variant font-headline font-bold text-xs tracking-widest hover:bg-surface-container-highest hover:text-on-surface transition-all active:scale-95">
              取消变更
            </button>
            <button
              onClick={() => alert('配置已保存（演示）')}
              className="px-8 py-2 bg-primary text-surface font-headline font-black text-sm tracking-[0.2em] shadow-[0_0_25px_rgba(245,97,27,0.3)] hover:scale-105 transition-all active:scale-95 flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-lg">save</span>
              应用配置
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgentConfigModal;