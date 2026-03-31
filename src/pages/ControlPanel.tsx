import { useState } from 'react';

const ControlPanel: React.FC = () => {
  const [healthPercent] = useState(98);
  const [cpuUsage] = useState(12.5);
  const [memoryUsed] = useState(4.2);
  const [memoryTotal] = useState(16);
  const [networkSpeed] = useState(124);
  const [activeSessions] = useState([
    { id: '#OC-9921', source: 'WebApp-Frontend', model: 'GPT-4o', tokens: 1204, duration: '12s', status: 'processing' },
    { id: '#OC-9920', source: 'iOS-MobileApp', model: 'Llama-3', tokens: 512, duration: '45s', status: 'queued' },
    { id: '#OC-9918', source: 'Background-Worker', model: 'GPT-4o', tokens: 8912, duration: '2m 14s', status: 'streaming' },
  ]);

  const [feishuEnabled, setFeishuEnabled] = useState(true);
  const [telegramEnabled, setTelegramEnabled] = useState(false);
  const [slackEnabled, setSlackEnabled] = useState(false);
  const [webhookEnabled, setWebhookEnabled] = useState(false);
  const [discordEnabled, setDiscordEnabled] = useState(false);

  return (
    <div className="p-6">
      {/* 1. 顶部并排卡片：健康度 + 配置（强制 flex 并排） */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px', marginBottom: '32px' }}>
        {/* 健康度环形图 - 降低高度 */}
        <div style={{ flex: '1 1 0%', minWidth: '280px' }} className="glass-panel rounded-xl p-5 flex flex-col items-center justify-center text-center relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-2 opacity-20 group-hover:opacity-40 transition-opacity">
            <span className="material-symbols-outlined text-4xl text-neon-blue">verified_user</span>
          </div>
          <p className="text-slate-400 text-[11px] font-medium mb-3 uppercase tracking-widest">系统健康度</p>
          <div className="relative size-36 flex items-center justify-center">
            <svg className="size-full -rotate-90 transform" viewBox="0 0 100 100">
              <circle className="text-slate-800" cx="50" cy="50" fill="transparent" r="45" stroke="currentColor" strokeWidth="8" />
              <circle
                className="text-primary"
                cx="50"
                cy="50"
                fill="transparent"
                r="45"
                stroke="currentColor"
                strokeDasharray="282.7"
                strokeDashoffset={282.7 * (1 - healthPercent / 100)}
                strokeLinecap="round"
                strokeWidth="8"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-bold text-slate-100">{healthPercent}%</span>
              <span className="text-[9px] text-primary font-medium tracking-tighter">稳定运行</span>
            </div>
          </div>
          <div className="mt-3 flex items-center gap-2 px-3 py-1 bg-primary/10 rounded-full border border-primary/20">
            <span className="size-1.5 bg-primary rounded-full"></span>
            <span className="text-[9px] font-semibold text-primary uppercase">实时监控中</span>
          </div>
        </div>

        {/* 快速配置区域 - 降低高度 */}
        <div style={{ flex: '2 1 0%', minWidth: '380px' }} className="glass-panel rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-slate-100">核心模型与连接配置</h3>
            <span className="text-[9px] text-slate-500 bg-slate-800/50 px-2 py-0.5 rounded">最后同步: 2分钟前</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-2">
              <label className="block text-[11px] font-medium text-slate-400">模型切换</label>
              <div className="relative">
                <select className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-3 py-2 text-slate-200 appearance-none focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all text-sm">
                  <option>OpenClaw-GPT-4o (当前)</option>
                  <option>Claw-Llama-3-70B</option>
                  <option>DeepSeek-V2.5-Turbo</option>
                </select>
                <span className="material-symbols-outlined absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500 text-sm">expand_more</span>
              </div>
            </div>
            <div className="space-y-2">
              <label className="block text-[11px] font-medium text-slate-400">API 密钥 (sk-...)</label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <input
                    className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-3 py-2 text-slate-200 focus:outline-none text-sm"
                    readOnly
                    type="password"
                    value="••••••••••••••••"
                  />
                  <span className="material-symbols-outlined absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 cursor-pointer hover:text-primary text-sm">visibility</span>
                </div>
                <button className="bg-primary hover:bg-primary/90 text-white px-3 rounded-lg flex items-center justify-center transition-colors">
                  <span className="material-symbols-outlined text-sm">refresh</span>
                </button>
              </div>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <div className="flex-1 min-w-[100px] p-2 bg-slate-900/40 border border-slate-800 rounded-lg">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[8px] text-slate-500 uppercase font-bold tracking-wider">并发限制</span>
                <span className="material-symbols-outlined text-primary text-xs">bolt</span>
              </div>
              <div className="text-sm font-bold">1,000 / s</div>
            </div>
            <div className="flex-1 min-w-[100px] p-2 bg-slate-900/40 border border-slate-800 rounded-lg">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[8px] text-slate-500 uppercase font-bold tracking-wider">上下文长度</span>
                <span className="material-symbols-outlined text-neon-blue text-xs">layers</span>
              </div>
              <div className="text-sm font-bold">128k</div>
            </div>
            <div className="flex-1 min-w-[100px] p-2 bg-slate-900/40 border border-slate-800 rounded-lg">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[8px] text-slate-500 uppercase font-bold tracking-wider">区域加速</span>
                <span className="material-symbols-outlined text-green-400 text-xs">public</span>
              </div>
              <div className="text-sm font-bold">已开启</div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. 资源使用卡片 - 三列并排（强制 flex） */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px', marginBottom: '32px' }}>
        <div style={{ flex: '1 1 0%', minWidth: '200px' }} className="glass-panel rounded-xl p-5 border-l-4 border-l-primary">
          <div className="flex justify-between items-start mb-3">
            <div>
              <p className="text-slate-400 text-sm">CPU 使用率</p>
              <h4 className="text-2xl font-bold mt-1 tracking-tight">{cpuUsage}%</h4>
            </div>
            <div className="p-2 bg-primary/10 rounded-lg">
              <span className="material-symbols-outlined text-primary">memory</span>
            </div>
          </div>
          <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <div className="bg-primary h-full" style={{ width: `${cpuUsage}%` }}></div>
          </div>
          <div className="flex justify-between mt-3 text-xs text-slate-500">
            <span>8 核心 / 16 线程</span>
            <span className="text-green-400">-2.1% 较昨日</span>
          </div>
        </div>
        <div style={{ flex: '1 1 0%', minWidth: '200px' }} className="glass-panel rounded-xl p-5 border-l-4 border-l-neon-blue">
          <div className="flex justify-between items-start mb-3">
            <div>
              <p className="text-slate-400 text-sm">内存占用</p>
              <h4 className="text-2xl font-bold mt-1 tracking-tight">
                {memoryUsed} GB <span className="text-sm font-normal text-slate-500">/ {memoryTotal}GB</span>
              </h4>
            </div>
            <div className="p-2 bg-neon-blue/10 rounded-lg">
              <span className="material-symbols-outlined text-neon-blue">developer_board</span>
            </div>
          </div>
          <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <div className="bg-neon-blue h-full" style={{ width: `${(memoryUsed / memoryTotal) * 100}%` }}></div>
          </div>
          <div className="flex justify-between mt-3 text-xs text-slate-500">
            <span>缓存占用: 1.1 GB</span>
            <span className="text-primary">+0.4% 较昨日</span>
          </div>
        </div>
        <div style={{ flex: '1 1 0%', minWidth: '200px' }} className="glass-panel rounded-xl p-5 border-l-4 border-l-emerald-400">
          <div className="flex justify-between items-start mb-3">
            <div>
              <p className="text-slate-400 text-sm">网络带宽</p>
              <h4 className="text-2xl font-bold mt-1 tracking-tight">{networkSpeed} Mbps</h4>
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

      {/* 3. 通知推送配置 - 强制 flex 并排，固定最小宽度 */}
      <div className="glass-panel rounded-xl p-5 mb-8">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <h3 className="text-base font-bold text-slate-100">通知推送配置 (Platforms)</h3>
            <span className="px-2 py-0.5 bg-primary/10 text-primary text-[9px] rounded uppercase font-bold tracking-wider">多平台支持</span>
          </div>
          <button className="text-xs text-primary hover:underline">管理 Webhook 节点</button>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
          {/* 飞书 */}
          <div style={{ flex: '1 1 0%', minWidth: '130px' }} className="glass-panel bg-white/5 border-primary/20 rounded-xl p-3 flex flex-col gap-2">
            <div className="flex justify-between items-start">
              <div className="size-7 bg-[#00D26A]/20 rounded-lg flex items-center justify-center text-[#00D26A]">
                <span className="material-symbols-outlined text-sm">send</span>
              </div>
              <div
                className={`flex h-4 w-7 items-center rounded-full p-0.5 cursor-pointer transition-colors ${
                  feishuEnabled ? 'bg-primary' : 'bg-slate-700'
                }`}
                onClick={() => setFeishuEnabled(!feishuEnabled)}
              >
                <div
                  className={`size-3 rounded-full bg-white shadow-sm transition-transform ${
                    feishuEnabled ? 'translate-x-3' : 'translate-x-0'
                  }`}
                />
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-200">飞书 (Feishu)</p>
              <p className="text-[9px] text-slate-500">状态: {feishuEnabled ? '已连接' : '未启用'}</p>
            </div>
          </div>
          {/* Telegram */}
          <div style={{ flex: '1 1 0%', minWidth: '130px' }} className="glass-panel bg-white/5 border-white/5 rounded-xl p-3 flex flex-col gap-2">
            <div className="flex justify-between items-start">
              <div className="size-7 bg-[#24A1DE]/20 rounded-lg flex items-center justify-center text-[#24A1DE]">
                <span className="material-symbols-outlined text-sm">rocket_launch</span>
              </div>
              <div
                className={`flex h-4 w-7 items-center rounded-full p-0.5 cursor-pointer ${
                  telegramEnabled ? 'bg-primary' : 'bg-slate-700'
                }`}
                onClick={() => setTelegramEnabled(!telegramEnabled)}
              >
                <div
                  className={`size-3 rounded-full bg-white shadow-sm transition-transform ${
                    telegramEnabled ? 'translate-x-3' : 'translate-x-0'
                  }`}
                />
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-200">Telegram</p>
              <p className="text-[9px] text-slate-500">状态: {telegramEnabled ? '已连接' : '未配置'}</p>
            </div>
          </div>
          {/* Slack */}
          <div style={{ flex: '1 1 0%', minWidth: '130px' }} className="glass-panel bg-white/5 border-white/5 rounded-xl p-3 flex flex-col gap-2">
            <div className="flex justify-between items-start">
              <div className="size-7 bg-[#4A154B]/20 rounded-lg flex items-center justify-center text-[#E01E5A]">
                <span className="material-symbols-outlined text-sm">tag</span>
              </div>
              <div
                className={`flex h-4 w-7 items-center rounded-full p-0.5 cursor-pointer ${
                  slackEnabled ? 'bg-primary' : 'bg-slate-700'
                }`}
                onClick={() => setSlackEnabled(!slackEnabled)}
              >
                <div
                  className={`size-3 rounded-full bg-white shadow-sm transition-transform ${
                    slackEnabled ? 'translate-x-3' : 'translate-x-0'
                  }`}
                />
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-200">Slack</p>
              <p className="text-[9px] text-slate-500">状态: {slackEnabled ? '已连接' : '未配置'}</p>
            </div>
          </div>
          {/* Custom Webhook */}
          <div style={{ flex: '1 1 0%', minWidth: '130px' }} className="glass-panel bg-white/5 border-white/5 rounded-xl p-3 flex flex-col gap-2">
            <div className="flex justify-between items-start">
              <div className="size-7 bg-slate-100/10 rounded-lg flex items-center justify-center text-slate-300">
                <span className="material-symbols-outlined text-sm">link</span>
              </div>
              <div
                className={`flex h-4 w-7 items-center rounded-full p-0.5 cursor-pointer ${
                  webhookEnabled ? 'bg-primary' : 'bg-slate-700'
                }`}
                onClick={() => setWebhookEnabled(!webhookEnabled)}
              >
                <div
                  className={`size-3 rounded-full bg-white shadow-sm transition-transform ${
                    webhookEnabled ? 'translate-x-3' : 'translate-x-0'
                  }`}
                />
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-200">Custom Webhook</p>
              <p className="text-[9px] text-slate-500">状态: {webhookEnabled ? '已启用' : '未启用'}</p>
            </div>
          </div>
          {/* Discord */}
          <div style={{ flex: '1 1 0%', minWidth: '130px' }} className="glass-panel bg-white/5 border-white/5 rounded-xl p-3 flex flex-col gap-2">
            <div className="flex justify-between items-start">
              <div className="size-7 bg-[#5865F2]/20 rounded-lg flex items-center justify-center text-[#5865F2]">
                <span className="material-symbols-outlined text-sm">forum</span>
              </div>
              <div
                className={`flex h-4 w-7 items-center rounded-full p-0.5 cursor-pointer ${
                  discordEnabled ? 'bg-primary' : 'bg-slate-700'
                }`}
                onClick={() => setDiscordEnabled(!discordEnabled)}
              >
                <div
                  className={`size-3 rounded-full bg-white shadow-sm transition-transform ${
                    discordEnabled ? 'translate-x-3' : 'translate-x-0'
                  }`}
                />
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-200">Discord</p>
              <p className="text-[9px] text-slate-500">状态: {discordEnabled ? '已连接' : '未配置'}</p>
            </div>
          </div>
        </div>
      </div>

      {/* 4. 活跃会话表格 */}
      <div className="glass-panel rounded-xl overflow-hidden">
        <div className="px-5 py-3 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h3 className="text-sm font-bold">活跃会话</h3>
            <span className="px-2 py-0.5 bg-slate-800 text-slate-400 text-[9px] rounded uppercase">{activeSessions.length}个进行中</span>
          </div>
          <button className="text-primary text-[11px] font-medium hover:underline flex items-center gap-1">
            查看全部 <span className="material-symbols-outlined text-xs">arrow_forward</span>
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-900/30 text-slate-500 text-[10px] uppercase tracking-wider">
              <tr>
                <th className="px-5 py-3 font-semibold">会话 ID</th>
                <th className="px-5 py-3 font-semibold">请求来源</th>
                <th className="px-5 py-3 font-semibold">使用模型</th>
                <th className="px-5 py-3 font-semibold">消耗 Token</th>
                <th className="px-5 py-3 font-semibold">持续时间</th>
                <th className="px-5 py-3 font-semibold">状态</th>
                <th className="px-5 py-3 font-semibold text-right">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {activeSessions.map((session) => (
                <tr key={session.id} className="hover:bg-white/5 transition-colors">
                  <td className="px-5 py-3 font-mono text-xs text-slate-300">{session.id}</td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-xs text-slate-500">
                        {session.source === 'WebApp-Frontend' ? 'api' : session.source === 'iOS-MobileApp' ? 'smartphone' : 'dns'}
                      </span>
                      <span className="text-xs">{session.source}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-xs">{session.model}</td>
                  <td className="px-5 py-3 text-xs">{session.tokens.toLocaleString()}</td>
                  <td className="px-5 py-3 text-xs">{session.duration}</td>
                  <td className="px-5 py-3">
                    <span className={`flex items-center gap-1.5 text-xs ${
                      session.status === 'processing' ? 'text-emerald-400' :
                      session.status === 'queued' ? 'text-neon-blue' :
                      'text-primary'
                    }`}>
                      <span className={`size-1.5 rounded-full ${
                        session.status === 'processing' ? 'bg-emerald-400 animate-pulse' :
                        session.status === 'queued' ? 'bg-neon-blue' :
                        'bg-primary'
                      }`}></span>
                      {session.status === 'processing' ? '处理中' : session.status === 'queued' ? '已排队' : '流式响应'}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-right">
                    <button className="text-slate-500 hover:text-red-400 transition-colors">
                      <span className="material-symbols-outlined text-sm">cancel</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ControlPanel;