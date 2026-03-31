import { useState } from 'react';

const LocalKnowledge: React.FC = () => {
  const [storageType, setStorageType] = useState<'local' | 'cloud'>('local');
  const [usedSpace] = useState(12.5);
  const [totalSpace] = useState(50);
  const usagePercent = (usedSpace / totalSpace) * 100;

  return (
    <div className="h-full flex flex-col">
      {/* 头部：只有标题和描述 */}
      <div className="px-8 pt-6 pb-4 flex-shrink-0">
        <div>
          <h2 className="text-3xl font-black text-white mb-1">知识库管理</h2>
          <p className="text-slate-400 text-sm">管理您的训练文档、数据集及公司知识资产</p>
        </div>
      </div>

      {/* 左右两栏 */}
      <div className="flex-1 flex gap-6 px-8 pb-8 min-h-0">
        {/* 左侧容器：flex 列，按钮在顶部，卡片在下方 */}
        <div className="flex-1 min-w-0 flex flex-col">
          {/* 按钮区域：在卡片外部，靠右显示，按钮已放大 */}
          <div className="flex justify-end mb-4">
            <button className="px-4 py-2 bg-primary rounded-lg text-white font-bold text-sm shadow-[0_0_15px_rgba(236,91,19,0.3)] hover:scale-105 transition-transform flex items-center gap-1.5">
              <span className="material-symbols-outlined text-base">add</span>
              新建文件夹
            </button>
          </div>

          {/* 卡片：占满剩余高度，内容垂直居中 */}
          <div className="flex-1 glass-panel rounded-2xl border-2 border-dashed border-white/10 flex flex-col items-center justify-center p-12 group hover:border-primary/50 transition-colors cursor-pointer">
            <div className="size-24 rounded-full bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-5xl text-slate-400 group-hover:text-primary transition-colors">upload_file</span>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">点击或将文件拖拽至此上传</h3>
            <p className="text-slate-500 text-sm mb-8 text-center max-w-sm">
              支持 PDF, TXT, DOCX, Markdown 等格式。最大支持 500MB，AI 将自动完成知识向量化。
            </p>
            <div className="flex gap-4">
              <div className="px-4 py-2 bg-white/5 rounded-lg border border-white/10 flex items-center gap-2">
                <span className="material-symbols-outlined text-blue-400">folder</span>
                <span className="text-xs font-medium text-slate-300">选择本地文件</span>
              </div>
              <div className="px-4 py-2 bg-white/5 rounded-lg border border-white/10 flex items-center gap-2">
                <span className="material-symbols-outlined text-purple-400">cloud_download</span>
                <span className="text-xs font-medium text-slate-300">从云端导入</span>
              </div>
            </div>
          </div>
        </div>

        {/* 右侧存储面板（不变） */}
        <div className="w-80 flex-shrink-0">
          <div className="h-full glass-panel rounded-2xl p-6 flex flex-col">
            <div className="flex items-center gap-2 mb-6">
              <span className="material-symbols-outlined text-primary">database</span>
              <h3 className="text-lg font-bold text-white">存储管理</h3>
            </div>

            {/* 存储切换 */}
            <div className="bg-black/40 p-1 rounded-xl flex mb-8 border border-white/5">
              <button
                className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                  storageType === 'local'
                    ? 'bg-primary text-white shadow-lg'
                    : 'text-slate-400 hover:text-white'
                }`}
                onClick={() => setStorageType('local')}
              >
                本地存储
              </button>
              <button
                className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                  storageType === 'cloud'
                    ? 'bg-primary text-white shadow-lg'
                    : 'text-slate-400 hover:text-white'
                }`}
                onClick={() => setStorageType('cloud')}
              >
                云端服务器
              </button>
            </div>

            {/* 进度监控 */}
            <div className="space-y-4 mb-8">
              <div className="flex justify-between items-end">
                <span className="text-sm font-semibold text-slate-200">
                  {storageType === 'local' ? '本地存储状态' : '云端存储状态'}
                </span>
                <span className="text-xs text-slate-400">
                  <span className="text-primary">{usedSpace} GB</span> / {totalSpace} GB
                </span>
              </div>
              <div className="h-2 bg-white/5 rounded-full overflow-hidden border border-white/5">
                <div
                  className="h-full bg-gradient-to-r from-primary to-orange-400 relative shadow-[0_0_10px_rgba(236,91,19,0.5)]"
                  style={{ width: `${usagePercent}%` }}
                ></div>
              </div>
              <p className="text-[10px] text-slate-500">
                实时监控已用空间和总空间。当空间不足时，AI 检索速度可能会受到影响。
              </p>
            </div>

            {/* 存储路径 */}
            <div className="mt-auto">
              <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-slate-400">存储路径</span>
                  <button className="text-[10px] font-bold text-primary hover:underline transition-all">
                    更改
                  </button>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm text-slate-500">folder_open</span>
                  <span className="text-xs text-slate-300 truncate">
                    C:\Users\Admin\AppData\Local\KnowledgeBase
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-white/5">
              <button className="w-full py-3 rounded-xl border border-white/10 text-slate-300 text-sm font-medium hover:bg-white/5 transition-all flex items-center justify-center gap-2">
                <span className="material-symbols-outlined text-lg">sync</span>
                同步云端备份
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocalKnowledge;