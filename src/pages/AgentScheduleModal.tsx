import React, { useState } from 'react';

interface AgentScheduleModalProps {
  agent: any;
  onClose: () => void;
}

const AgentScheduleModal: React.FC<AgentScheduleModalProps> = ({ agent, onClose }) => {
  const [cronExpr, setCronExpr] = useState('0 0 * * *');
  const [autoMode, setAutoMode] = useState(true);

  const tasks = [
    { name: '数据库同步 #882', status: 'completed', time: '2分钟前', icon: 'check_circle' },
    { name: '资产扫描程序', status: 'running', time: '执行中', icon: 'sync' },
    { name: '日志归档异常', status: 'error', time: '已拦截', icon: 'error' },
  ];

  const ganttItems = [
    { name: '协议刷新', start: 0, width: 24, color: '#ffb599' },
    { name: '云端同步', start: 40, width: 48, color: '#00f1fe' },
    { name: '深度清洗循环', start: 50, width: 64, color: 'rgba(255,181,153,0.2)' },
    { name: '安全审查', start: 80, width: 20, color: '#ffb4ab' },
  ];

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-6 bg-black/20 backdrop-blur-md">
      <div className="bg-[#231916]/80 backdrop-blur-sm w-full max-w-5xl rounded-xl border border-orange-500/20 shadow-[0_20px_50px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col max-h-[90vh]">
        {/* 顶部装饰条 */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent"></div>

        <div className="flex flex-1 overflow-hidden">
          {/* 左侧角色信息（与 Config 弹窗一致） */}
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
            <p className="text-xs text-secondary font-headline tracking-widest mb-8">高级协议代理</p>
            <div className="w-full space-y-4">
              <div className="p-3 bg-surface-container-lowest/80 rounded border-b border-orange-500/20">
                <p className="text-[10px] text-orange-200/40 uppercase font-headline mb-1">核心负载</p>
                <p className="text-sm font-medium text-on-surface">42%</p>
              </div>
              <div className="w-full h-1 bg-surface-container-highest rounded-full overflow-hidden">
                <div className="w-[42%] h-full bg-primary"></div>
              </div>
              <div className="p-3 bg-surface-container-lowest/80 rounded border-b border-orange-500/20">
                <p className="text-[10px] text-orange-200/40 uppercase font-headline mb-1">协议版本</p>
                <p className="text-sm font-medium text-secondary-fixed-dim">V-2.4.0</p>
              </div>
              <div className="p-3 bg-surface-container-lowest/80 rounded border-b border-orange-500/20">
                <p className="text-[10px] text-orange-200/40 uppercase font-headline mb-1">任务成功率</p>
                <p className="text-sm font-medium text-secondary-fixed-dim">99.8%</p>
              </div>
            </div>
            <button className="mt-auto flex items-center gap-2 text-error text-xs font-headline uppercase tracking-widest hover:text-error/80 transition-colors" onClick={onClose}>
              <span className="material-symbols-outlined text-sm">cancel</span> 关闭
            </button>
          </div>

          {/* 右侧内容 */}
          <div className="flex-1 flex flex-col overflow-hidden bg-surface-dim/40">
            {/* 头部（含关闭按钮） */}
            <div className="p-6 border-b border-orange-500/10 flex justify-between items-center">
              <div>
                <h1 className="text-2xl font-headline font-bold text-on-background tracking-tight">任务调度与排期中心</h1>
                <p className="text-on-surface-variant text-sm mt-1">自主代理执行逻辑管理系统</p>
              </div>
              <button onClick={onClose} className="text-orange-200/40 hover:text-on-surface transition-colors">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
              {/* 两列布局：强制 flex 并排 */}
              <div className="flex flex-col md:flex-row gap-8 mb-8">
                {/* 左侧：Cron 表达式定义 */}
                <div className="flex-1 space-y-4">
                  <label className="block text-xs font-label text-on-surface-variant uppercase tracking-widest">Cron 表达式定义</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-primary/50">schedule</span>
                    <input
                      className="w-full bg-surface-container-lowest border border-outline-variant/40 rounded-sm py-3 pl-12 pr-4 font-headline text-primary focus:border-primary focus:ring-0 transition-all"
                      placeholder="输入 cron 规则..."
                      value={cronExpr}
                      onChange={(e) => setCronExpr(e.target.value)}
                    />
                  </div>
                  <div className="flex gap-4 text-[10px]">
                    <span className="text-on-surface-variant/60">下一轮执行: <span className="text-on-background">2024-05-20 00:00:00</span></span>
                    <span className="text-on-surface-variant/60">频率: <span className="text-on-background">每日零点</span></span>
                  </div>
                </div>

                {/* 右侧：实时任务队列 */}
                <div className="flex-1 space-y-4">
                  <label className="block text-xs font-label text-on-surface-variant uppercase tracking-widest">实时任务队列</label>
                  <div className="bg-surface-container-lowest/50 border border-outline-variant/20 rounded-sm overflow-hidden">
                    <div className="max-h-40 overflow-y-auto">
                      {tasks.map((task, idx) => (
                        <div key={idx} className="p-3 border-b border-outline-variant/10 flex items-center justify-between hover:bg-white/5 transition-colors">
                          <div className="flex items-center gap-3">
                            <span className={`material-symbols-outlined text-sm ${
                              task.status === 'completed' ? 'text-secondary-fixed-dim' :
                              task.status === 'running' ? 'text-primary' : 'text-error'
                            }`} style={{ fontVariationSettings: "'FILL' 1" }}>{task.icon}</span>
                            <span className="text-xs font-label">{task.name}</span>
                          </div>
                          <span className={`text-[10px] ${task.status === 'running' ? 'text-secondary-fixed-dim animate-pulse' : task.status === 'error' ? 'text-error' : 'text-on-surface-variant'}`}>
                            {task.time}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* 甘特图 */}
              <div>
                <label className="block text-xs font-label text-on-surface-variant uppercase tracking-widest mb-4">24小时执行概览</label>
                <div className="bg-surface-container-lowest/30 border border-outline-variant/20 rounded-sm p-4 relative overflow-x-auto">
                  <div className="min-w-[600px]">
                    {/* 时间轴：从00:00到24:00，每4小时一个刻度，共7个刻度 */}
                    <div className="flex border-b border-outline-variant/20 pb-2 mb-4" style={{ backgroundSize: '40px 100%', backgroundImage: 'linear-gradient(to right, rgba(90, 65, 56, 0.2) 1px, transparent 1px)' }}>
                      <div className="w-[calc(100%/7)] text-[10px] text-on-surface-variant font-label text-center">00:00</div>
                      <div className="w-[calc(100%/7)] text-[10px] text-on-surface-variant font-label text-center">04:00</div>
                      <div className="w-[calc(100%/7)] text-[10px] text-on-surface-variant font-label text-center">08:00</div>
                      <div className="w-[calc(100%/7)] text-[10px] text-on-surface-variant font-label text-center">12:00</div>
                      <div className="w-[calc(100%/7)] text-[10px] text-on-surface-variant font-label text-center">16:00</div>
                      <div className="w-[calc(100%/7)] text-[10px] text-on-surface-variant font-label text-center">20:00</div>
                      <div className="w-[calc(100%/7)] text-[10px] text-on-surface-variant font-label text-center">24:00</div>
                    </div>
                    <div className="space-y-6">
                      {ganttItems.map((item, idx) => (
                        <div key={idx} className="relative h-4 w-full">
                          <div
                            className="absolute h-full flex items-center px-2"
                            style={{
                              left: `${item.start}%`,
                              width: `${item.width}%`,
                              backgroundColor: `${item.color}20`,
                              borderLeft: `2px solid ${item.color}`,
                            }}
                          >
                            <span className="text-[8px] font-bold whitespace-nowrap" style={{ color: item.color }}>{item.name}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="absolute left-[calc(100%*8/24)] top-0 bottom-0 w-[1px] bg-secondary-container/50 shadow-[0_0_10px_#00f1fe] z-10">
                      <div className="absolute top-0 -translate-x-1/2 bg-secondary-container text-on-secondary-container px-1 py-0.5 rounded-sm text-[8px] font-bold">现在</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 bg-surface-container-low/80 border-t border-outline-variant/20 flex justify-end gap-4">
              <button className="px-6 py-2 border border-outline-variant hover:bg-white/5 text-on-background font-headline font-semibold text-sm transition-all active:scale-95 flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">play_arrow</span>
                手动触发任务
              </button>
              <button className="px-8 py-2 bg-primary-container text-on-primary-fixed font-headline font-bold text-sm hover:bg-primary transition-all active:scale-95 flex items-center gap-2 shadow-lg shadow-primary-container/20">
                <span className="material-symbols-outlined text-sm">save</span>
                更新排期配置
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgentScheduleModal;