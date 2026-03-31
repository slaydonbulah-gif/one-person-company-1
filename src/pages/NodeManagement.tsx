import { useState } from 'react';

const NodeManagement: React.FC = () => {
  // 节点数据
  const [nodes] = useState([
    {
      id: 1,
      location: 'US East (N. Virginia)',
      provider: 'us-east-1a • AWS',
      flag: '🇺🇸',
      status: 'online',
      latency: 32,
      load: 65,
      bandwidth: '1.2 Gbps',
    },
    {
      id: 2,
      location: 'Asia Pacific (Tokyo)',
      provider: 'ap-northeast-1 • GCP',
      flag: '🇯🇵',
      status: 'online',
      latency: 118,
      load: 25,
      bandwidth: '450 Mbps',
      highlight: true,
    },
    {
      id: 3,
      location: 'Europe (Frankfurt)',
      provider: 'eu-central-1 • Hetzner',
      flag: '🇩🇪',
      status: 'offline',
      latency: null,
      load: 0,
      bandwidth: '0 Mbps',
    },
    {
      id: 4,
      location: 'South America (Sao Paulo)',
      provider: 'sa-east-1 • Azure',
      flag: '🇧🇷',
      status: 'online',
      latency: 215,
      load: 88,
      bandwidth: '1.8 Gbps',
    },
  ]);

  const [selectedNode, setSelectedNode] = useState(nodes[1]); // 默认选中东京节点

  const getStatusBadge = (status: string) => {
    if (status === 'online') {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-green-500/10 text-green-500 text-xs font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
          在线
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-500/10 text-red-500 text-xs font-medium">
        <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
        离线
      </span>
    );
  };

  return (
    <div className="p-6 h-full overflow-hidden">
      {/* 使用 flex 布局确保左右并排 */}
      <div style={{ display: 'flex', gap: '1rem', height: 'calc(100% - 2rem)' }}>
        {/* 左侧节点列表区域 */}
        <div className="flex-1 flex flex-col gap-4 overflow-hidden">
          {/* 页面标题区 */}
          <div className="flex justify-between items-end px-2">
            <div>
              <h2 className="text-3xl font-bold mb-1">节点管理</h2>
              <p className="text-slate-400 text-sm">实时监控全球基础设施运行状态</p>
            </div>
            <div className="flex gap-2">
              <button className="flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/30 text-primary rounded-lg text-sm font-semibold hover:bg-primary hover:text-white transition-all">
                <span className="material-symbols-outlined text-sm">add</span>
                添加新节点
              </button>
            </div>
          </div>

          {/* 表格卡片 */}
          <div className="glass-panel rounded-xl overflow-hidden flex flex-col flex-1">
            <div className="p-4 border-b border-white/10 flex gap-2">
              <button className="px-4 py-1.5 bg-primary text-white rounded-lg text-xs font-medium">全部节点</button>
              <button className="px-4 py-1.5 hover:bg-white/5 rounded-lg text-xs font-medium transition-colors">在线 (12)</button>
              <button className="px-4 py-1.5 hover:bg-white/5 rounded-lg text-xs font-medium transition-colors">离线 (2)</button>
              <button className="px-4 py-1.5 hover:bg-white/5 rounded-lg text-xs font-medium transition-colors">高延迟</button>
            </div>
            <div className="flex-1 overflow-y-auto custom-scrollbar">
              <table className="w-full text-left border-collapse">
                <thead className="sticky top-0 bg-[#2c1a14]/80 backdrop-blur-md z-20">
                  <tr className="text-slate-400 text-xs uppercase tracking-wider">
                    <th className="px-6 py-4 font-semibold">地理位置</th>
                    <th className="px-6 py-4 font-semibold">状态</th>
                    <th className="px-6 py-4 font-semibold">延迟</th>
                    <th className="px-6 py-4 font-semibold">带宽负载</th>
                    <th className="px-6 py-4 font-semibold text-right">操作</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {nodes.map((node) => (
                    <tr
                      key={node.id}
                      className={`hover:bg-white/5 transition-colors group cursor-pointer ${
                        selectedNode?.id === node.id ? 'bg-white/5 border-l-2 border-primary' : ''
                      }`}
                      onClick={() => setSelectedNode(node)}
                    >
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-6 rounded bg-slate-800 overflow-hidden flex items-center justify-center text-[10px]">
                            {node.flag}
                          </div>
                          <div>
                            <p className={`font-medium ${selectedNode?.id === node.id ? 'text-primary' : ''}`}>
                              {node.location}
                            </p>
                            <p className="text-xs text-slate-500">{node.provider}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-5">{getStatusBadge(node.status)}</td>
                      <td className="px-6 py-5 text-sm font-mono text-primary">
                        {node.latency ? `${node.latency}ms` : '--'}
                      </td>
                      <td className="px-6 py-5">
                        <div className="w-32">
                          <div className="flex justify-between text-[10px] mb-1">
                            <span>{node.load}%</span>
                            <span className="text-slate-500">{node.bandwidth}</span>
                          </div>
                          <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-primary rounded-full"
                              style={{ width: `${node.load}%` }}
                            ></div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-5 text-right">
                        <button className="text-slate-400 hover:text-primary transition-colors">
                          <span className="material-symbols-outlined">more_vert</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* 右侧详情面板 */}
        <aside className="w-96 glass-panel rounded-xl p-6 flex flex-col gap-6 overflow-y-auto custom-scrollbar border-white/10 shadow-2xl relative z-20">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold">节点详情</h3>
            <button className="text-slate-400 hover:text-white">
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>

          {selectedNode && (
            <>
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
                  <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-3xl">dns</span>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">东京节点 (Tokyo-01)</p>
                    <p className="font-bold">45.76.108.*</p>
                    <p className="text-[10px] text-green-500 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                      运行中 • 14d 2h 31m
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                    <p className="text-[10px] text-slate-400 uppercase tracking-widest mb-1">CPU 核心</p>
                    <p className="text-xl font-bold">8 Cores</p>
                  </div>
                  <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                    <p className="text-[10px] text-slate-400 uppercase tracking-widest mb-1">内存总量</p>
                    <p className="text-xl font-bold">16 GB</p>
                  </div>
                </div>
              </div>

              <div className="space-y-6 pt-4 border-t border-white/10">
                <div>
                  <div className="flex justify-between items-end mb-3">
                    <h4 className="text-sm font-semibold">硬件负载曲线</h4>
                    <span className="text-xs text-slate-500">过去 24 小时</span>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-xs mb-2">
                        <span className="text-slate-400">CPU 使用率</span>
                        <span className="text-primary font-mono">42%</span>
                      </div>
                      <div className="h-16 relative w-full bg-white/5 rounded-lg overflow-hidden border border-white/5">
                        <div className="absolute inset-0 flex items-end gap-[2px] px-1 pb-1">
                          {[30, 45, 60, 35, 50, 42, 55, 30, 25, 48, 42].map((height, i) => (
                            <div
                              key={i}
                              className="flex-1 bg-primary/20 rounded-t-sm"
                              style={{ height: `${height}%` }}
                            ></div>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs mb-2">
                        <span className="text-slate-400">内存占用</span>
                        <span className="text-primary font-mono">78%</span>
                      </div>
                      <div className="h-16 relative w-full bg-white/5 rounded-lg overflow-hidden border border-white/5">
                        <div className="absolute inset-0 flex items-end gap-[2px] px-1 pb-1">
                          {[60, 65, 62, 70, 75, 78, 74, 72, 68, 75, 78].map((height, i) => (
                            <div
                              key={i}
                              className="flex-1 bg-primary/20 rounded-t-sm"
                              style={{ height: `${height}%` }}
                            ></div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-primary/10 border border-primary/20">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="material-symbols-outlined text-primary text-sm">bolt</span>
                    <span className="text-xs font-bold uppercase tracking-wider">智能诊断</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    当前节点负载稳定。检测到来自 <span className="text-primary">22.148.*.*</span> 的流量略有异常波动，建议保持关注。
                  </p>
                </div>
              </div>

              <div className="mt-auto grid grid-cols-2 gap-3 pt-4 border-t border-white/10">
                <button className="flex items-center justify-center gap-2 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-semibold transition-colors">
                  <span className="material-symbols-outlined text-sm">terminal</span> 终端连接
                </button>
                <button className="flex items-center justify-center gap-2 py-2.5 rounded-lg bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white text-xs font-semibold transition-colors">
                  <span className="material-symbols-outlined text-sm">power_settings_new</span> 重启节点
                </button>
              </div>
            </>
          )}
        </aside>
      </div>
    </div>
  );
};

export default NodeManagement;