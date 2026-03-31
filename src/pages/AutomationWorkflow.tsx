import { useState } from 'react';

const AutomationWorkflow: React.FC = () => {
  const [activeTasks] = useState([
    {
      id: 'workflow-v2-001',
      name: '分布式网页抓取引擎',
      progress: 84,
      threads: 64,
      throughput: '1.2k req/s',
      borderColor: '#00f2ff', // neon-blue
      textColor: '#00f2ff',
      gradientFrom: '#00f2ff',
      gradientTo: '#bc13fe',
    },
    {
      id: 'task-social-99',
      name: '社交媒体自动分析',
      progress: 32,
      model: 'GPT-4o',
      load: '45%',
      borderColor: '#bc13fe', // neon-purple
      textColor: '#bc13fe',
      gradientFrom: '#bc13fe',
      gradientTo: '#ec489a',
    },
  ]);

  const [scheduledTasks] = useState([
    {
      id: 1,
      name: '每日财务报表生成',
      cron: '0 0 * * *',
      description: '每天午夜从 Stripe 提取数据并发送邮件',
      status: 'enabled',
      lastRun: '3小时前',
      successRate: 100,
    },
    {
      id: 2,
      name: '系统日志备份与清理',
      cron: '0 2 * * 0',
      description: '每周日凌晨清理冗余数据',
      status: 'paused',
      lastRun: '4天前',
      successRate: 92,
    },
  ]);

  const [history] = useState([
    { time: '10:45:22', workflow: '价格监控网格', status: 'success', duration: '12s', result: '已更新 42 个 SKU' },
    { time: '10:30:00', workflow: 'Twitter 关键词监听', status: 'success', duration: '持续中', result: '同步至数据库' },
    { time: '09:15:10', workflow: '自动发票 PDF 转换', status: 'failed', duration: '2s', result: 'Timeout: CDN unreachable' },
  ]);

  return (
    <div className="flex-1 overflow-y-auto custom-scrollbar relative">
      {/* 头部 - 去除玻璃效果和外框 */}
      <header className="sticky top-0 z-10 px-8 flex justify-between items-center py-2 bg-transparent">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">自动化工作流</h2>
          <p className="text-slate-400 text-sm mt-1">管理、监控并优化您的分布式自动化脚本</p>
        </div>
        <button className="bg-primary hover:bg-primary-dark text-white font-semibold py-2.5 px-6 rounded-xl flex items-center gap-2 transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-primary/20">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path d="M12 4v16m8-8H4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
          创建新工作流
        </button>
      </header>

      <div className="p-8 space-y-8">
        {/* 正在运行的脚本 */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-green opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-neon-green"></span>
              </span>
              正在运行的脚本
            </h3>
            <span className="text-xs text-slate-500 font-mono">2 个活跃中 / 12 个待处理</span>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
            {activeTasks.map((task) => (
              <div
                key={task.id}
                style={{
                  flex: '1 1 300px',
                  minWidth: '280px',
                  borderLeftWidth: '4px',
                  borderLeftColor: task.borderColor,
                }}
                className="glass-panel p-5 rounded-2xl relative overflow-hidden"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="font-bold text-slate-100">{task.name}</h4>
                    <p className="text-xs text-slate-400">ID: {task.id}</p>
                  </div>
                  <span style={{ color: task.textColor }} className="font-mono text-xs">
                    {task.progress}%
                  </span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1.5 mb-2 overflow-hidden">
                  <div
                    style={{
                      width: `${task.progress}%`,
                      background: `linear-gradient(to right, ${task.gradientFrom}, ${task.gradientTo})`,
                    }}
                    className="h-full rounded-full"
                  ></div>
                </div>
                <div className="flex justify-between items-center mt-4">
                  <div className="flex gap-2 text-[10px] text-slate-500 uppercase tracking-widest">
                    {task.threads ? (
                      <>
                        <span>线程: {task.threads}</span>
                        <span>吞吐: {task.throughput}</span>
                      </>
                    ) : (
                      <>
                        <span>模型: {task.model}</span>
                        <span>负载: {task.load}</span>
                      </>
                    )}
                  </div>
                  <button className="text-red-400 hover:text-red-300 text-xs flex items-center gap-1 transition-colors">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path clipRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8 7a1 1 0 00-1 1v4a1 1 0 001 1h4a1 1 0 001-1V8a1 1 0 00-1-1H8z" fillRule="evenodd" />
                    </svg>
                    终止
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 工作流列表 & 选项卡 */}
        <section>
          <div className="flex items-center gap-6 border-b border-white/10 mb-6">
            <button className="pb-4 border-b-2 border-primary text-primary font-bold px-2">定时任务 (8)</button>
            <button className="pb-4 border-b-2 border-transparent text-slate-500 hover:text-slate-300 transition-colors px-2">执行历史</button>
            <button className="pb-4 border-b-2 border-transparent text-slate-500 hover:text-slate-300 transition-colors px-2">脚本控制</button>
          </div>

          {/* 定时任务列表 - 降低卡片高度 */}
          <div className="grid grid-cols-1 gap-4">
            {scheduledTasks.map((task) => (
              <div
                key={task.id}
                className="glass-panel p-4 rounded-2xl flex flex-col md:flex-row md:items-center gap-4 hover:bg-white/5 transition-all group cursor-pointer"
              >
                {/* 图标缩小 */}
                <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-neon-blue group-hover:scale-110 transition-transform">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  </svg>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h5 className="font-bold text-base">{task.name}</h5>
                    <span className={`px-2 py-0.5 rounded text-[9px] ${
                      task.status === 'enabled'
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                        : 'bg-slate-700 text-slate-400 border border-white/5'
                    } uppercase tracking-tighter`}>
                      {task.status === 'enabled' ? '已启用' : '暂停'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1 italic line-clamp-1">
                    "{task.cron}" - {task.description}
                  </p>
                </div>
                {/* 统计信息紧凑排列 */}
                <div className="flex items-center gap-4 px-3 border-x border-white/5 hidden lg:flex">
                  <div className="text-center">
                    <p className="text-[10px] text-slate-500 mb-0.5 uppercase">上次运行</p>
                    <p className="font-mono text-xs">{task.lastRun}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-[10px] text-slate-500 mb-0.5 uppercase">成功率</p>
                    <p className={`font-mono text-xs ${task.successRate === 100 ? 'text-neon-green' : 'text-amber-400'}`}>
                      {task.successRate}%
                    </p>
                  </div>
                </div>
                {/* 操作按钮紧凑 */}
                <div className="flex items-center gap-1">
                  <button className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition-all">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                      <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                  </button>
                  <button className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition-all">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                  </button>
                  <button className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition-all">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}

            {/* 添加新任务占位卡片 - 同样降低高度 */}
            <div className="glass-panel p-4 rounded-2xl flex flex-col md:flex-row md:items-center gap-4 hover:bg-white/5 transition-all group cursor-pointer border-dashed border-white/20">
              <div className="w-10 h-10 rounded-xl bg-slate-900 border border-white/5 flex items-center justify-center text-slate-600">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M12 6v6m0 0v6m0-6h6m-6 0H6" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                </svg>
              </div>
              <div className="flex-1">
                <h5 className="font-bold text-base text-slate-500">添加新的定时任务</h5>
                <p className="text-xs text-slate-600 mt-0.5">点击定义新的触发器、逻辑和输出动作</p>
              </div>
              <div className="hidden lg:block w-24 h-1.5 bg-slate-800 rounded-full"></div>
            </div>
          </div>
        </section>

        {/* 执行历史摘要 */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">执行历史</h3>
            <a className="text-xs hover:underline text-primary" href="#">查看全部日志 →</a>
          </div>
          <div className="glass-panel rounded-2xl overflow-hidden">
            <table className="w-full text-left text-sm">
              <thead className="bg-white/5 text-slate-400 uppercase text-[10px] tracking-widest">
                <tr>
                  <th className="px-6 py-4">时间</th>
                  <th className="px-6 py-4">工作流名称</th>
                  <th className="px-6 py-4">状态</th>
                  <th className="px-6 py-4">时长</th>
                  <th className="px-6 py-4">结果</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {history.map((item, idx) => (
                  <tr key={idx} className="hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4 font-mono">{item.time}</td>
                    <td className="px-6 py-4">{item.workflow}</td>
                    <td className="px-6 py-4">
                      <span className={item.status === 'success' ? 'text-primary font-medium' : 'text-red-400'}>
                        {item.status === 'success' ? '成功' : '失败'}
                      </span>
                    </td>
                    <td className="px-6 py-4">{item.duration}</td>
                    <td className="px-6 py-4 text-slate-500">{item.result}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {/* 装饰背景光晕 */}
      <div className="fixed -bottom-24 -right-24 w-[600px] h-[600px] bg-neon-purple/10 blur-[120px] -z-10 rounded-full"></div>
      <div className="fixed -top-24 -left-24 w-[600px] h-[600px] bg-neon-blue/10 blur-[120px] -z-10 rounded-full"></div>
    </div>
  );
};

export default AutomationWorkflow;