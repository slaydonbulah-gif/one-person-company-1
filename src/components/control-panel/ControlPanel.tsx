import React from 'react';

const ControlPanel: React.FC = () => {
  return (
    <div className="control-panel-container w-full">
      {/* DEBUG: ControlPanel is loaded */}
      <div className="bg-red-500 text-white p-4 mb-4 rounded-lg">
        🚀 ControlPanel组件已加载 - 如果看到此消息，说明组件渲染正常
      </div>
      {/* Top Hero Stats Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
        {/* Health Index Ring */}
        <div className="lg:col-span-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-8 flex flex-col items-center justify-center text-center relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-40 transition-opacity">
            <span className="material-symbols-outlined text-6xl text-[#00f2ff]">verified_user</span>
          </div>
          <p className="text-slate-400 text-sm font-medium mb-6 uppercase tracking-widest">系统健康度</p>
          <div className="relative size-48 flex items-center justify-center">
            <svg className="size-full -rotate-90 transform" viewBox="0 0 100 100">
              <circle className="text-slate-800" cx="50" cy="50" fill="transparent" r="45" stroke="currentColor" strokeWidth="8"></circle>
              <circle className="text-primary" cx="50" cy="50" fill="transparent" r="45" stroke="currentColor" strokeDasharray="282.7" strokeDashoffset="5.6" strokeLinecap="round" strokeWidth="8"></circle>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-bold text-slate-100">98%</span>
              <span className="text-xs text-primary font-medium tracking-tighter">稳定运行</span>
            </div>
          </div>
          <div className="mt-6 flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full border border-primary/20">
            <span className="size-2 bg-primary rounded-full"></span>
            <span className="text-xs font-semibold text-primary uppercase">实时监控中</span>
          </div>
        </div>

        {/* Quick Config */}
        <div className="lg:col-span-8 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-8">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold text-slate-100">核心模型与连接配置</h3>
            <span className="text-xs text-slate-500 bg-slate-800/50 px-2 py-1 rounded">最后同步: 2分钟前</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <label className="block text-sm font-medium text-slate-400">模型切换</label>
              <div className="relative">
                <select className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-slate-200 appearance-none focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all">
                  <option>OpenClaw-GPT-4o (当前)</option>
                  <option>Claw-Llama-3-70B</option>
                  <option>DeepSeek-V2.5-Turbo</option>
                </select>
                <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">expand_more</span>
              </div>
            </div>
            <div className="space-y-4">
              <label className="block text-sm font-medium text-slate-400">API 密钥 (sk-...)</label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <input className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-slate-200 focus:outline-none" readOnly type="password" value="••••••••••••••••"/>
                  <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 cursor-pointer hover:text-primary">visibility</span>
                </div>
                <button className="bg-primary hover:bg-primary/90 text-white px-4 rounded-xl flex items-center justify-center transition-colors">
                  <span className="material-symbols-outlined">refresh</span>
                </button>
              </div>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <div className="flex-1 min-w-[120px] p-4 bg-slate-900/40 border border-slate-800 rounded-xl">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">并发限制</span>
                <span className="material-symbols-outlined text-primary text-sm">bolt</span>
              </div>
              <div className="text-lg font-bold">1,000 / s</div>
            </div>
            <div className="flex-1 min-w-[120px] p-4 bg-slate-900/40 border border-slate-800 rounded-xl">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">上下文长度</span>
                <span className="material-symbols-outlined text-neon-blue text-sm">layers</span>
              </div>
              <div className="text-lg font-bold">128k</div>
            </div>
            <div className="flex-1 min-w-[120px] p-4 bg-slate-900/40 border border-slate-800 rounded-xl">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">区域加速</span>
                <span className="material-symbols-outlined text-green-400 text-sm">public</span>
              </div>
              <div className="text-lg font-bold">已开启</div>
            </div>
          </div>
        </div>
      </div>

      {/* Resource Usage Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="glass-panel rounded-xl p-6 border-l-4 border-l-primary">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-slate-400 text-sm">CPU 使用率</p>
              <h4 className="text-2xl font-bold mt-1 tracking-tight">12.5%</h4>
            </div>
            <div className="p-2 bg-primary/10 rounded-lg">
              <span className="material-symbols-outlined text-primary">memory</span>
            </div>
          </div>
          <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <div className="bg-primary h-full" style={{ width: '12.5%' }}></div>
          </div>
          <div className="flex justify-between mt-3 text-xs text-slate-500">
            <span>8 核心 / 16 线程</span>
            <span className="text-green-400">-2.1% 较昨日</span>
          </div>
        </div>
        <div className="glass-panel rounded-xl p-6 border-l-4 border-l-neon-blue">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-slate-400 text-sm">内存占用</p>
              <h4 className="text-2xl font-bold mt-1 tracking-tight">4.2 GB <span className="text-sm font-normal text-slate-500">/ 16GB</span></h4>
            </div>
            <div className="p-2 bg-neon-blue/10 rounded-lg">
              <span className="material-symbols-outlined text-neon-blue">developer_board</span>
            </div>
          </div>
          <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <div className="bg-neon-blue h-full" style={{ width: '26%' }}></div>
          </div>
          <div className="flex justify-between mt-3 text-xs text-slate-500">
            <span>缓存占用: 1.1 GB</span>
            <span className="text-primary">+0.4% 较昨日</span>
          </div>
        </div>
        <div className="glass-panel rounded-xl p-6 border-l-4 border-l-emerald-400">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-slate-400 text-sm">网络带宽</p>
              <h4 className="text-2xl font-bold mt-1 tracking-tight">124 Mbps</h4>
            </div>
            <div className="p-2 bg-emerald-400/10 rounded-lg">
              <span className="material-symbols-outlined text-emerald-400">swap_vert</span>
            </div>
          </div>
          <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <div className="bg-emerald-400 h-full" style={{ width: '45%' }}></div>
          </div>
          <div className="flex justify-between mt-3 text-xs text-slate-500">
            <span>上传: 45Mbps / 下载: 79Mbps</span>
            <span className="text-green-400">+15% 实时</span>
          </div>
        </div>
      </div>

      {/* Webhooks Config */}
      <div className="glass-panel rounded-xl p-8 mb-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <h3 className="text-xl font-bold text-slate-100">通知推送配置 (Platforms)</h3>
            <span className="px-2 py-0.5 bg-primary/10 text-primary text-[10px] rounded uppercase font-bold tracking-wider">多平台支持</span>
          </div>
          <button className="text-xs text-primary hover:underline">管理 Webhook 节点</button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {/* Feishu */}
          <div className="glass-panel bg-white/5 border-primary/20 rounded-xl p-4 flex flex-col gap-3 relative">
            <div className="flex justify-between items-start">
              <div className="size-10 bg-[#00D26A]/20 rounded-lg flex items-center justify-center text-[#00D26A]">
                <span className="material-symbols-outlined">send</span>
              </div>
              <div className="flex h-5 w-9 items-center rounded-full bg-primary p-0.5 cursor-pointer">
                <div className="size-4 rounded-full bg-white shadow-sm transform translate-x-4 transition-transform"></div>
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-200">飞书 (Feishu)</p>
              <p className="text-[10px] text-slate-500">状态: 已连接</p>
            </div>
          </div>
          {/* Telegram */}
          <div className="glass-panel bg-white/5 border-white/5 rounded-xl p-4 flex flex-col gap-3">
            <div className="flex justify-between items-start">
              <div className="size-10 bg-[#24A1DE]/20 rounded-lg flex items-center justify-center text-[#24A1DE]">
                <span className="material-symbols-outlined">rocket_launch</span>
              </div>
              <div className="flex h-5 w-9 items-center rounded-full bg-slate-700 p-0.5 cursor-pointer">
                <div className="size-4 rounded-full bg-white shadow-sm transition-transform"></div>
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-200">Telegram</p>
              <p className="text-[10px] text-slate-500">状态: 未配置</p>
            </div>
          </div>
          {/* Slack */}
          <div className="glass-panel bg-white/5 border-white/5 rounded-xl p-4 flex flex-col gap-3">
            <div className="flex justify-between items-start">
              <div className="size-10 bg-[#4A154B]/20 rounded-lg flex items-center justify-center text-[#E01E5A]">
                <span className="material-symbols-outlined">tag</span>
              </div>
              <div className="flex h-5 w-9 items-center rounded-full bg-slate-700 p-0.5 cursor-pointer">
                <div className="size-4 rounded-full bg-white shadow-sm transition-transform"></div>
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-200">Slack</p>
              <p className="text-[10px] text-slate-500">状态: 未配置</p>
            </div>
          </div>
          {/* Generic Webhook */}
          <div className="glass-panel bg-white/5 border-white/5 rounded-xl p-4 flex flex-col gap-3">
            <div className="flex justify-between items-start">
              <div className="size-10 bg-slate-100/10 rounded-lg flex items-center justify-center text-slate-300">
                <span className="material-symbols-outlined">link</span>
              </div>
              <div className="flex h-5 w-9 items-center rounded-full bg-slate-700 p-0.5 cursor-pointer">
                <div className="size-4 rounded-full bg-white shadow-sm transition-transform"></div>
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-200">Custom Webhook</p>
              <p className="text-[10px] text-slate-500">状态: 未启用</p>
            </div>
          </div>
          {/* Discord */}
          <div className="glass-panel bg-white/5 border-white/5 rounded-xl p-4 flex flex-col gap-3">
            <div className="flex justify-between items-start">
              <div className="size-10 bg-[#5865F2]/20 rounded-lg flex items-center justify-center text-[#5865F2]">
                <span className="material-symbols-outlined">forum</span>
              </div>
              <div className="flex h-5 w-9 items-center rounded-full bg-slate-700 p-0.5 cursor-pointer">
                <div className="size-4 rounded-full bg-white shadow-sm transition-transform"></div>
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-200">Discord</p>
              <p className="text-[10px] text-slate-500">状态: 未配置</p>
            </div>
          </div>
        </div>
      </div>

      {/* Active Sessions */}
      <div className="glass-panel rounded-xl overflow-hidden">
        <div className="px-8 py-6 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h3 className="text-lg font-bold">活跃会话</h3>
            <span className="px-2 py-0.5 bg-slate-800 text-slate-400 text-[10px] rounded uppercase">24个进行中</span>
          </div>
          <button className="text-primary text-sm font-medium hover:underline flex items-center gap-1">
            查看全部 <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-900/30 text-slate-500 text-xs uppercase tracking-wider">
              <tr>
                <th className="px-8 py-4 font-semibold">会话 ID</th>
                <th className="px-8 py-4 font-semibold">请求来源</th>
                <th className="px-8 py-4 font-semibold">使用模型</th>
                <th className="px-8 py-4 font-semibold">消耗 Token</th>
                <th className="px-8 py-4 font-semibold">持续时间</th>
                <th className="px-8 py-4 font-semibold">状态</th>
                <th className="px-8 py-4 font-semibold text-right">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              <tr className="hover:bg-white/5 transition-colors">
                <td className="px-8 py-4 font-mono text-sm text-slate-300">#OC-9921</td>
                <td className="px-8 py-4">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm text-slate-500">api</span>
                    <span className="text-sm">WebApp-Frontend</span>
                  </div>
                </td>
                <td className="px-8 py-4 text-sm">GPT-4o</td>
                <td className="px-8 py-4 text-sm">1,204</td>
                <td className="px-8 py-4 text-sm">12s</td>
                <td className="px-8 py-4">
                  <span className="flex items-center gap-1.5 text-xs text-emerald-400">
                    <span className="size-1.5 bg-emerald-400 rounded-full animate-pulse"></span>
                    处理中
                  </span>
                </td>
                <td className="px-8 py-4 text-right">
                  <button className="text-slate-500 hover:text-red-400 transition-colors">
                    <span className="material-symbols-outlined">cancel</span>
                  </button>
                </td>
              </tr>
              <tr className="hover:bg-white/5 transition-colors">
                <td className="px-8 py-4 font-mono text-sm text-slate-300">#OC-9920</td>
                <td className="px-8 py-4">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm text-slate-500">smartphone</span>
                    <span className="text-sm">iOS-MobileApp</span>
                  </div>
                </td>
                <td className="px-8 py-4 text-sm">Llama-3</td>
                <td className="px-8 py-4 text-sm">512</td>
                <td className="px-8 py-4 text-sm">45s</td>
                <td className="px-8 py-4">
                  <span className="flex items-center gap-1.5 text-xs text-neon-blue">
                    <span className="size-1.5 bg-neon-blue rounded-full"></span>
                    已排队
                  </span>
                </td>
                <td className="px-8 py-4 text-right">
                  <button className="text-slate-500 hover:text-red-400 transition-colors">
                    <span className="material-symbols-outlined">cancel</span>
                  </button>
                </td>
              </tr>
              <tr className="hover:bg-white/5 transition-colors">
                <td className="px-8 py-4 font-mono text-sm text-slate-300">#OC-9918</td>
                <td className="px-8 py-4">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm text-slate-500">dns</span>
                    <span className="text-sm">Background-Worker</span>
                  </div>
                </td>
                <td className="px-8 py-4 text-sm">GPT-4o</td>
                <td className="px-8 py-4 text-sm">8,912</td>
                <td className="px-8 py-4 text-sm">2m 14s</td>
                <td className="px-8 py-4">
                  <span className="flex items-center gap-1.5 text-xs text-primary">
                    <span className="size-1.5 bg-primary rounded-full"></span>
                    流式响应
                  </span>
                </td>
                <td className="px-8 py-4 text-right">
                  <button className="text-slate-500 hover:text-red-400 transition-colors">
                    <span className="material-symbols-outlined">cancel</span>
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ControlPanel;