import { useState, useEffect } from 'react';

interface VirtualDesktopProps {
  onExpandSidebar: () => void;
  onExit: () => void;
}

const VirtualDesktop: React.FC<VirtualDesktopProps> = ({ onExpandSidebar, onExit }) => {
  const [showChat, setShowChat] = useState(true);
  const [selectedAgent, setSelectedAgent] = useState('系统专家');

  // 进入虚拟电脑时允许缩放，离开时恢复固定
  useEffect(() => {
    // 进入时允许缩放
    window.windowControls?.setResizable(true);
    return () => {
      // 离开时恢复固定大小
      window.windowControls?.setResizable(false);
    };
  }, []);

  const messages = [
    { role: 'agent', name: '系统专家', text: '身份验证成功。内核版本 4.2.0-Alpha 运行稳定。OpenClaw 准备就绪，等待命令输入。今天我该如何优化您的工作流程？', time: '09:42:12' },
    { role: 'user', name: '用户', text: '运行全面的节点诊断并报告任何潜在的延迟峰值。', time: '09:43:05' },
    { role: 'agent', name: '系统专家', text: '正在启动诊断扫描...\n[扫描 节点_01] 0.4ms\n[扫描 节点_02] 0.2ms\n[扫描 节点_03] 检测到 12.8ms 延迟峰值', time: '09:43:22' },
  ];

  return (
    <div className="relative h-full w-full overflow-hidden">
      {/* 背景改为 absolute，只覆盖组件内部 */}
      <div className="absolute inset-0 z-0 desktop-bg"></div>

      {/* 顶部 AppBar - 重构 */}
      <header className="fixed top-0 w-full z-50 flex justify-between items-center px-4 bg-[#1a110e]/60 backdrop-blur-xl shadow-[0_0_15px_rgba(236,91,19,0.1)] h-10 border-b border-outline-variant/10">
        {/* 左侧：展开侧边栏按钮（取代 OpenClaw 文字） */}
        <div className="flex items-center gap-4">
          <button
            onClick={onExpandSidebar}
            className="p-1 text-[#f1dfd8]/70 hover:text-primary hover:bg-[#3d322e]/50 transition-all rounded active:scale-95"
            title="展开侧边栏"
          >
            <span className="material-symbols-outlined text-lg">chevron_right</span>
          </button>
        </div>

        {/* 右侧：硬件遥测 + 功能按钮组（右移） */}
        <div className="flex items-center gap-4 font-label text-[10px] tracking-widest uppercase text-on-surface-variant pr-4">
          {/* 硬件遥测（保留） */}
          <div className="flex items-center gap-2 px-2 py-1 bg-surface-container-lowest rounded-sm border border-outline-variant/20">
            <span className="text-[#ec5b13]">CPU</span> <span>16 核</span> <span className="text-[#ec5b13]">32%</span>
          </div>
          <div className="flex items-center gap-2 px-2 py-1 bg-surface-container-lowest rounded-sm border border-outline-variant/20">
            <span className="text-[#ec5b13]">RAM</span> <span>64GB DDR5</span> <span className="text-[#ec5b13]">12.4GB</span>
          </div>
          <div className="flex items-center gap-2 px-2 py-1 bg-surface-container-lowest rounded-sm border border-outline-variant/20">
            <span className="material-symbols-outlined text-xs">settings_input_antenna</span>
            <span>OC-网络</span> <span className="text-secondary-container">稳定</span>
          </div>

          {/* 按钮组：设置、通知、关机、用户头像 */}
          <div className="flex items-center gap-2 ml-2">
            <button className="p-1 text-[#f1dfd8]/70 hover:text-[#ec5b13] transition-colors">
              <span className="material-symbols-outlined text-sm">settings</span>
            </button>
            <button className="p-1 text-[#f1dfd8]/70 hover:text-[#ec5b13] transition-colors">
              <span className="material-symbols-outlined text-sm">notifications</span>
            </button>
            {/* 关机按钮（退出虚拟电脑） */}
            <button
              onClick={onExit}
              className="p-1 text-[#f1dfd8]/70 hover:text-error transition-colors"
              title="关机并退出"
            >
              <span className="material-symbols-outlined text-sm">power_settings_new</span>
            </button>
            <div className="w-6 h-6 rounded-full overflow-hidden border border-[#ec5b13]/50">
              <img
                alt="User Profile"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA0tu1dZnnm4Q84YbUgNeyOmdDB0WFrYISEnOuthye9Emkl4jqetlSnDI1rGhnzFOFkjV_-jkQ5N8Urc_V2B_zeW8FWuCeRgVOS0Lk4eGddhjMhsTiSN8ISsQFuz_wJnLM1dB1e-LIt9BlCiie-v2hzmz1nBo9kZq5s8Y0FP0BbQ0dCbFinRhkVtZTHr8k4XCAKwj4MXFbLxrNneFFOMVjx0mt16w1_IVRKmQ60SEeotUT9hJaxCPt9tXwcogtJhmSuuL5P3PuyRQ"
              />
            </div>
          </div>
        </div>
      </header>

      {/* 主内容区域（不再有左侧栏） */}
      <main className="mt-10 p-8 h-[calc(100vh-2.5rem)] relative">
        {/* 桌面快捷方式 */}
        <div className="grid grid-cols-1 gap-8 w-24">
          <div className="flex flex-col items-center gap-1 group cursor-pointer">
            <div className="w-12 h-12 glass-panel bg-surface-container/40 rounded-lg flex items-center justify-center border border-outline-variant/10 group-hover:bg-primary/20 transition-all duration-300">
              <span className="material-symbols-outlined text-primary text-2xl">folder_open</span>
            </div>
            <span className="text-[10px] font-label uppercase tracking-widest text-on-surface/80">资源库</span>
          </div>
          <div className="flex flex-col items-center gap-1 group cursor-pointer">
            <div className="w-12 h-12 glass-panel bg-surface-container/40 rounded-lg flex items-center justify-center border border-outline-variant/10 group-hover:bg-primary/20 transition-all duration-300">
              <span className="material-symbols-outlined text-secondary-fixed-dim text-2xl">dns</span>
            </div>
            <span className="text-[10px] font-label uppercase tracking-widest text-on-surface/80">节点</span>
          </div>
          <div className="flex flex-col items-center gap-1 group cursor-pointer">
            <div className="w-12 h-12 glass-panel bg-surface-container/40 rounded-lg flex items-center justify-center border border-outline-variant/10 group-hover:bg-primary/20 transition-all duration-300">
              <span className="material-symbols-outlined text-tertiary text-2xl">shield_with_heart</span>
            </div>
            <span className="text-[10px] font-label uppercase tracking-widest text-on-surface/80">状态</span>
          </div>
        </div>

        {/* 悬浮机器人 FAB */}
        <button 
          onClick={() => setShowChat(!showChat)}
          className="fixed bottom-8 right-8 w-14 h-14 bg-[#ec5b13] rounded-full flex items-center justify-center text-white shadow-[0_0_20px_#ec5b13] z-[60] animate-breathe cursor-pointer transition-transform active:scale-95"
        >
          <span className="material-symbols-outlined !text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>smart_toy</span>
        </button>

        {/* 聊天窗口 */}
        {showChat && (
          <div className="absolute bottom-8 right-8 w-[440px] h-[620px] flex flex-col glass-panel bg-surface-container-low/90 rounded-xl border border-outline-variant/20 shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* 智能体选择栏 */}
            <div className="bg-surface-container-lowest border-b border-outline-variant/10 overflow-hidden">
              <div className="flex items-center p-2 gap-2 overflow-x-auto no-scrollbar scroll-smooth">
                {['系统专家', '安全顾问', '数据分析师', '运维助手', '脚本专家'].map((agent) => (
                  <button
                    key={agent}
                    className={`flex-shrink-0 flex flex-col items-center p-2 rounded min-w-[76px] transition-all ${
                      selectedAgent === agent ? 'bg-primary/20 border border-primary/40' : 'hover:bg-surface-container-highest'
                    }`}
                    onClick={() => setSelectedAgent(agent)}
                  >
                    <span className={`material-symbols-outlined text-xl ${selectedAgent === agent ? 'text-primary' : 'text-on-surface-variant/60'}`}>
                      {agent === '系统专家' ? 'person_apron' : agent === '安全顾问' ? 'admin_panel_settings' : agent === '数据分析师' ? 'analytics' : agent === '运维助手' ? 'build' : 'terminal'}
                    </span>
                    <span className={`text-[9px] font-label uppercase tracking-tighter mt-1 whitespace-nowrap ${selectedAgent === agent ? 'text-primary' : 'text-on-surface-variant'}`}>
                      {agent}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* 当前智能体头部 */}
            <div className="p-4 flex items-center gap-4 bg-gradient-to-r from-primary/5 to-transparent border-b border-outline-variant/10">
              <div className="relative">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-primary/40 shadow-[0_0_15px_rgba(236,91,19,0.3)]">
                  <img alt="System Specialist Agent" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBtXsQ8zY07FMwGYo2nkWAX8aW48vVtG_XPEBrCWlQE17FwOL0qCI9oGvs2vA6hID7FrJU4IEWxSW13SHYzFcChi33-oP4WTgn5LOt4qGHM93ndA8c66TAoUhynOrgJmL0Od9HNfQlyZLdy4u6zUHimbEb5Es8YnJyGqP2icEuMtgAVpLEgB1wE6v-P8cOdFHZ6dIvoB-jL4Up3nCf5NLKX2Glp5HBhcXX1VgHraYUVOGDT9uzUndm76Y7v_GEnqQsn6BXN5NKtKA"/>
                </div>
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-primary rounded-full border-2 border-surface shadow-[0_0_8px_#ec5b13]"></div>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-headline font-bold text-[#ec5b13] uppercase tracking-wider text-sm">{selectedAgent}</h3>
                <p className="text-[11px] font-body text-on-surface-variant leading-tight truncate">
                  {selectedAgent === '系统专家' ? 'OC-核心优化与协议管理。内核级操作的主要授权方。' : '专业领域智能体，等待您的指令。'}
                </p>
              </div>
              <div className="flex gap-2">
                <span className="material-symbols-outlined text-on-surface-variant text-sm cursor-pointer hover:text-on-surface">minimize</span>
                <span className="material-symbols-outlined text-on-surface-variant text-sm cursor-pointer hover:text-on-surface" onClick={() => setShowChat(false)}>close</span>
              </div>
            </div>

            {/* 聊天历史区域 */}
            <div className="flex-1 p-6 overflow-y-auto space-y-6 font-body scrollbar-thin scrollbar-thumb-outline-variant custom-scrollbar">
              <div className="flex flex-col items-center">
                <div className="text-[10px] font-label uppercase tracking-[0.2em] text-on-surface-variant/40 py-2 border-y border-outline-variant/5 w-full text-center">
                  会话已建立 // 09:42:12 UTC
                </div>
              </div>
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex gap-3 max-w-[90%] ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}>
                  <div className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center border ${msg.role === 'user' ? 'bg-secondary-container/20 border-secondary-container/30' : 'bg-primary/20 border-primary/30'}`}>
                    <span className="material-symbols-outlined text-[14px]">{msg.role === 'user' ? 'person' : 'smart_toy'}</span>
                  </div>
                  <div className={`p-3 rounded-lg ${msg.role === 'user' ? 'bg-surface-container-highest rounded-tr-none border border-secondary-container/10' : 'bg-surface-container rounded-tl-none border border-outline-variant/10'}`}>
                    <p className="text-xs leading-relaxed text-on-surface/90 whitespace-pre-line">{msg.text}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* 输入框 */}
            <div className="p-4 bg-surface-container-lowest border-t border-outline-variant/20">
              <div className="flex items-center gap-3 font-mono text-sm group">
                <span className="text-primary font-bold">OC:\&gt;</span>
                <div className="flex-1 flex items-center">
                  <span className="text-on-surface/90">分析节点_03的延迟峰值</span>
                  <span className="cursor-blink"></span>
                </div>
                <span className="material-symbols-outlined text-on-surface-variant hover:text-primary cursor-pointer transition-colors">send</span>
              </div>
            </div>
          </div>
        )}

        {/* 系统 HUD 覆盖层 */}
        <div className="absolute top-2 right-1/2 translate-x-1/2 glass-panel bg-surface-container-low/40 px-6 py-2 rounded-full border border-outline-variant/20 flex gap-8 items-center pointer-events-none">
          <div className="flex flex-col">
            <span className="text-[8px] font-label text-on-surface-variant uppercase tracking-widest">轨道位置</span>
            <span className="text-xs font-mono text-primary">34.92N / 122.4W</span>
          </div>
          <div className="w-px h-6 bg-outline-variant/30"></div>
          <div className="flex flex-col">
            <span className="text-[8px] font-label text-on-surface-variant uppercase tracking-widest">协议状态</span>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-secondary-container shadow-[0_0_8px_rgba(0,241,254,0.5)]"></div>
              <span className="text-xs font-mono text-secondary-container uppercase">已加密</span>
            </div>
          </div>
        </div>
      </main>

      {/* 底部任务栏 */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 flex gap-4 items-center">
        <div className="flex gap-2 p-1 glass-panel bg-surface-container-low/60 rounded-xl border border-outline-variant/10">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center hover:bg-surface-container-highest cursor-pointer transition-all">
            <span className="material-symbols-outlined text-on-surface">grid_view</span>
          </div>
          <div className="w-10 h-10 rounded-lg flex items-center justify-center hover:bg-surface-container-highest cursor-pointer transition-all">
            <span className="material-symbols-outlined text-primary">browser_updated</span>
          </div>
          <div className="w-10 h-10 rounded-lg flex items-center justify-center hover:bg-surface-container-highest cursor-pointer transition-all">
            <span className="material-symbols-outlined text-on-surface">mail</span>
          </div>
          <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-primary/20 border border-primary/30 cursor-pointer">
            <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>chat</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VirtualDesktop;