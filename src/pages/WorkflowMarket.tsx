const WorkflowMarket: React.FC = () => {
  return (
    <div className="w-full px-6 md:px-10 py-4">
      {/* 背景装饰层（与 HTML 一致） */}
      <div className="fixed inset-0 starfield pointer-events-none opacity-20"></div>
      <div className="fixed inset-0 grid-overlay pointer-events-none opacity-40"></div>

      {/* Hero Section - 强制 flex 左右并排 */}
      <div style={{ display: 'flex', gap: '24px', marginBottom: '48px', flexWrap: 'wrap' }}>
        {/* Main Featured - 左宽（无半透明背景） */}
        <div style={{ flex: '2', minWidth: '280px' }} className="relative group overflow-hidden rounded-lg border border-outline-variant/10 h-[400px]">
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent z-10"></div>
          <img
            alt="Main Featured Banner"
            className="absolute inset-0 w-full h-full object-cover opacity-50 transition-transform duration-700 group-hover:scale-105"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC2LrVBx7p10VKMoDhNCSyGpnms68jFPMgx7CSWKoCRKo4xQ-C3aiFe09MU2mGTj40RbYTDCIeVfh_IMUeLE097nzZaRZOstI6_6b5632ctKUTKF16iB6NY_9fcc67Wd8IUeZPcklq95A_bftsFYQDDVSWpk1XmgZebRukD74Po8QaZPOz_Vo5z7c-ErRdIO7o4kvD-4XeOP9ailjq8GIiUny-a9vCoBgksCrHhuzIexg5r-FrMXml-XvgRNJSMdKb3LDyiWRuZOg"
          />
          <div className="absolute bottom-0 left-0 p-8 z-20 w-full">
            <div className="flex items-center gap-2 mb-3">
              <span className="px-2 py-0.5 bg-primary-container text-on-primary-container text-[10px] font-bold uppercase tracking-widest rounded-sm">Featured</span>
              <span className="text-secondary-fixed-dim text-xs font-mono">ID: OW-9921-X</span>
            </div>
            <h1 className="text-4xl font-headline font-bold text-on-surface mb-4 leading-tight">
              神经网络自动化：<br />电商流量全域监控系统
            </h1>
            <p className="text-on-surface-variant max-w-xl mb-6 font-body">
              集成多维数据采集与异常检测，自动识别库存波动并触发补货逻辑。目前成功率高达 99.8%。
            </p>
            <div className="flex gap-4">
              <button className="bg-gradient-to-br from-primary-container to-primary text-on-primary-fixed font-headline font-bold px-6 py-2 rounded-sm shadow-[0_0_15px_rgba(245,97,27,0.3)] hover:brightness-110 transition-all flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">content_copy</span>
                立即克隆
              </button>
              <button className="px-6 py-2 border border-outline-variant/30 text-on-surface hover:bg-surface-container transition-colors font-headline text-sm uppercase">
                查看详情
              </button>
            </div>
          </div>
        </div>

        {/* Secondary Featured - 右窄（无半透明背景） */}
        <div style={{ flex: '1', minWidth: '260px' }} className="relative group overflow-hidden rounded-lg border border-outline-variant/10 h-[400px]">
          <div className="absolute inset-0 bg-gradient-to-br from-secondary-container/10 to-transparent z-10"></div>
          <div className="absolute inset-0 flex flex-col p-8 z-20">
            <span className="text-secondary-fixed-dim font-headline text-xs uppercase tracking-widest mb-2">新发布</span>
            <h2 className="text-2xl font-headline font-bold mb-4 text-on-surface">
              抖音爆款<br />实时爆款监控
            </h2>
            <div className="mt-auto">
              <div className="w-full h-32 mb-6 relative bg-surface-container-lowest rounded overflow-hidden">
                <svg className="absolute inset-0 w-full h-full p-4" viewBox="0 0 200 100">
                  <path d="M20,50 L50,20 L80,60 L120,30 L150,70 L180,40" fill="none" stroke="#00f1fe" strokeWidth="2" />
                  <circle cx="20" cy="50" fill="#ffb599" r="4" />
                  <circle cx="180" cy="40" fill="#ffb599" r="4" />
                </svg>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-on-surface-variant">行业：<b className="text-secondary-fixed-dim">抖音</b></span>
                <button className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center text-primary hover:bg-primary hover:text-on-primary transition-all">
                  <span className="material-symbols-outlined">add</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters & Search Row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '24px', marginBottom: '32px', borderBottom: '1px solid rgba(90, 65, 56, 0.1)', paddingBottom: '24px' }}>
        <div>
          <h3 className="text-2xl font-headline font-bold text-on-surface tracking-tight">所有工作流模版</h3>
          <p className="text-on-surface-variant text-sm mt-1">发现由社区贡献的高级自动化逻辑</p>
        </div>
        <div style={{ display: 'flex', gap: '16px' }}>
          <div className="relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-sm">search</span>
            <input
              className="bg-surface-container-lowest border-0 border-b-2 border-outline-variant focus:ring-0 focus:border-primary w-64 pl-10 text-sm text-on-surface py-2"
              placeholder="搜索模版..."
              type="text"
            />
          </div>
          <button className="bg-surface-container text-on-surface-variant px-4 py-2 text-xs font-headline flex items-center gap-2 hover:bg-surface-container-high transition-colors">
            <span className="material-symbols-outlined text-sm">filter_list</span>
            过滤
          </button>
        </div>
      </div>

      {/* Workflow Grid - 强制三列 grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
        {/* 卡片 1 */}
        <div className="glass-panel rounded-sm p-5 hover:border-primary/40 transition-all group flex flex-col border border-outline-variant/10">
          <div className="flex justify-between items-start mb-4">
            <div className="flex flex-col">
              <span className="text-[10px] font-headline text-primary uppercase tracking-tighter mb-1">E-commerce</span>
              <h4 className="text-lg font-headline font-bold text-on-surface group-hover:text-primary transition-colors">多平台订单同步引擎</h4>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-[10px] text-on-surface-variant uppercase">成功率</span>
              <span className="text-xs font-mono text-secondary-container">98.4%</span>
            </div>
          </div>
          <div className="bg-surface-container-lowest h-28 rounded-sm mb-5 relative flex items-center justify-center border border-outline-variant/5">
            <div className="absolute inset-0 grid-overlay opacity-10"></div>
            <div className="flex items-center gap-4 relative z-10">
              <div className="w-8 h-8 rounded-sm bg-surface-container-highest border border-outline-variant/20 flex items-center justify-center">
                <span className="material-symbols-outlined text-xs text-secondary">api</span>
              </div>
              <div className="h-[1px] w-8 bg-outline-variant"></div>
              <div className="w-8 h-8 rounded-sm bg-surface-container-highest border border-outline-variant/20 flex items-center justify-center">
                <span className="material-symbols-outlined text-xs text-primary">smart_toy</span>
              </div>
              <div className="h-[1px] w-8 bg-outline-variant"></div>
              <div className="w-8 h-8 rounded-sm bg-surface-container-highest border border-outline-variant/20 flex items-center justify-center">
                <span className="material-symbols-outlined text-xs text-secondary">database</span>
              </div>
            </div>
          </div>
          <p className="text-xs text-on-surface-variant mb-6 line-clamp-2">自动抓取淘宝、京东、拼多多后台订单，统一格式后同步至您的 ERP 系统或 Google Sheets。</p>
          <div className="mt-auto pt-4 border-t border-outline-variant/10 flex items-center justify-between">
            <div className="flex -space-x-2">
              <div className="w-6 h-6 rounded-full border border-surface bg-stone-700"></div>
              <div className="w-6 h-6 rounded-full border border-surface bg-stone-600"></div>
              <span className="text-[10px] text-on-surface-variant flex items-center ml-4">+2.4k used</span>
            </div>
            <button className="bg-surface-container-highest text-on-surface text-[10px] font-headline uppercase tracking-widest px-3 py-1.5 hover:bg-primary hover:text-on-primary transition-all">
              克隆至工作区
            </button>
          </div>
        </div>

        {/* 卡片 2 */}
        <div className="glass-panel rounded-sm p-5 hover:border-primary/40 transition-all group flex flex-col border border-outline-variant/10">
          <div className="flex justify-between items-start mb-4">
            <div className="flex flex-col">
              <span className="text-[10px] font-headline text-primary uppercase tracking-tighter mb-1">Social Media</span>
              <h4 className="text-lg font-headline font-bold text-on-surface group-hover:text-primary transition-colors">全网舆情自动日报</h4>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-[10px] text-on-surface-variant uppercase">成功率</span>
              <span className="text-xs font-mono text-secondary-container">96.1%</span>
            </div>
          </div>
          <div className="bg-surface-container-lowest h-28 rounded-sm mb-5 relative flex items-center justify-center border border-outline-variant/5">
            <div className="absolute inset-0 grid-overlay opacity-10"></div>
            <div className="flex flex-col items-center gap-2 relative z-10">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-sm bg-surface-container-highest border border-outline-variant/20"></div>
                <div className="w-6 h-6 rounded-sm bg-surface-container-highest border border-outline-variant/20"></div>
              </div>
              <span className="material-symbols-outlined text-sm text-primary">arrow_downward</span>
              <div className="w-10 h-6 rounded-sm bg-surface-container-highest border border-outline-variant/20 flex items-center justify-center">
                <span className="material-symbols-outlined text-[10px] text-secondary">description</span>
              </div>
            </div>
          </div>
          <p className="text-xs text-on-surface-variant mb-6 line-clamp-2">监控微博、小红书、知乎关键词，利用 GPT-4 分析情感倾向并生成 PDF 日报发送至邮箱。</p>
          <div className="mt-auto pt-4 border-t border-outline-variant/10 flex items-center justify-between">
            <div className="flex -space-x-2">
              <div className="w-6 h-6 rounded-full border border-surface bg-blue-900"></div>
              <span className="text-[10px] text-on-surface-variant flex items-center ml-4">+841 次使用</span>
            </div>
            <button className="bg-surface-container-highest text-on-surface text-[10px] font-headline uppercase tracking-widest px-3 py-1.5 hover:bg-primary hover:text-on-primary transition-all">
              克隆至工作区
            </button>
          </div>
        </div>

        {/* 卡片 3 */}
        <div className="glass-panel rounded-sm p-5 hover:border-primary/40 transition-all group flex flex-col border border-outline-variant/10">
          <div className="flex justify-between items-start mb-4">
            <div className="flex flex-col">
              <span className="text-[10px] font-headline text-primary uppercase tracking-tighter mb-1">Cyber Security</span>
              <h4 className="text-lg font-headline font-bold text-on-surface group-hover:text-primary transition-colors">自适应防火墙策略优化</h4>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-[10px] text-on-surface-variant uppercase">成功率</span>
              <span className="text-xs font-mono text-secondary-container">99.9%</span>
            </div>
          </div>
          <div className="bg-surface-container-lowest h-28 rounded-sm mb-5 relative flex items-center justify-center border border-outline-variant/5">
            <div className="absolute inset-0 grid-overlay opacity-10"></div>
            <div className="relative w-full h-full p-4 overflow-hidden">
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full border border-primary/20 animate-pulse"></div>
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full border border-secondary/10"></div>
              <span className="material-symbols-outlined absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-primary">shield</span>
            </div>
          </div>
          <p className="text-xs text-on-surface-variant mb-6 line-clamp-2">识别异常流量模式，自动更新云端安全组规则。支持 AWS, Google Cloud, Azure。</p>
          <div className="mt-auto pt-4 border-t border-outline-variant/10 flex items-center justify-between">
            <div className="flex -space-x-2">
              <div className="w-6 h-6 rounded-full border border-surface bg-orange-900"></div>
              <div className="w-6 h-6 rounded-full border border-surface bg-orange-700"></div>
              <span className="text-[10px] text-on-surface-variant flex items-center ml-4">+5.1k 次使用</span>
            </div>
            <button className="bg-surface-container-highest text-on-surface text-[10px] font-headline uppercase tracking-widest px-3 py-1.5 hover:bg-primary hover:text-on-primary transition-all">
              克隆至工作区
            </button>
          </div>
        </div>

        {/* 卡片 4 */}
        <div className="glass-panel rounded-sm p-5 hover:border-primary/40 transition-all group flex flex-col border border-outline-variant/10">
          <div className="flex justify-between items-start mb-4">
            <div className="flex flex-col">
              <span className="text-[10px] font-headline text-primary uppercase tracking-tighter mb-1">Productivity</span>
              <h4 className="text-lg font-headline font-bold text-on-surface group-hover:text-primary transition-colors">会议纪要生成与任务分配</h4>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-[10px] text-on-surface-variant uppercase">成功率</span>
              <span className="text-xs font-mono text-secondary-container">92.7%</span>
            </div>
          </div>
          <div className="bg-surface-container-lowest h-28 rounded-sm mb-5 relative flex items-center justify-center border border-outline-variant/5">
            <div className="absolute inset-0 grid-overlay opacity-10"></div>
            <div className="flex items-center gap-1">
              <span className="material-symbols-outlined text-stone-500">mic</span>
              <div className="flex items-center gap-0.5 px-2">
                <div className="w-1 h-4 bg-primary"></div>
                <div className="w-1 h-6 bg-primary"></div>
                <div className="w-1 h-3 bg-primary"></div>
                <div className="w-1 h-5 bg-primary"></div>
              </div>
              <span className="material-symbols-outlined text-secondary">task_alt</span>
            </div>
          </div>
          <p className="text-xs text-on-surface-variant mb-6 line-clamp-2">录音自动转文字，AI 提取行动项，并自动在 Notion 和 Slack 中创建任务提醒。</p>
          <div className="mt-auto pt-4 border-t border-outline-variant/10 flex items-center justify-between">
            <div className="flex -space-x-2">
              <div className="w-6 h-6 rounded-full border border-surface bg-purple-900"></div>
              <span className="text-[10px] text-on-surface-variant flex items-center ml-4">+1.2k 次使用</span>
            </div>
            <button className="bg-surface-container-highest text-on-surface text-[10px] font-headline uppercase tracking-widest px-3 py-1.5 hover:bg-primary hover:text-on-primary transition-all">
              克隆至工作区
            </button>
          </div>
        </div>

        {/* 卡片 5 */}
        <div className="glass-panel rounded-sm p-5 hover:border-primary/40 transition-all group flex flex-col border border-outline-variant/10">
          <div className="flex justify-between items-start mb-4">
            <div className="flex flex-col">
              <span className="text-[10px] font-headline text-primary uppercase tracking-tighter mb-1">CRM</span>
              <h4 className="text-lg font-headline font-bold text-on-surface group-hover:text-primary transition-colors">潜在客户自动评分系统</h4>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-[10px] text-on-surface-variant uppercase">成功率</span>
              <span className="text-xs font-mono text-secondary-container">97.0%</span>
            </div>
          </div>
          <div className="bg-surface-container-lowest h-28 rounded-sm mb-5 relative flex items-center justify-center border border-outline-variant/5">
            <div className="absolute inset-0 grid-overlay opacity-10"></div>
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-secondary text-2xl">person_search</span>
              <span className="material-symbols-outlined text-stone-600">trending_flat</span>
              <div className="bg-primary/20 px-2 py-1 rounded text-[10px] font-mono text-primary font-bold">SCORE: 88</div>
            </div>
          </div>
          <p className="text-xs text-on-surface-variant mb-6 line-clamp-2">基于客户行为、公司规模、行业背景，多维度自动打分并推送到销售团队工作台。</p>
          <div className="mt-auto pt-4 border-t border-outline-variant/10 flex items-center justify-between">
            <div className="flex -space-x-2">
              <div className="w-6 h-6 rounded-full border border-surface bg-emerald-900"></div>
              <span className="text-[10px] text-on-surface-variant flex items-center ml-4">+3.5k 次使用</span>
            </div>
            <button className="bg-surface-container-highest text-on-surface text-[10px] font-headline uppercase tracking-widest px-3 py-1.5 hover:bg-primary hover:text-on-primary transition-all">
              克隆至工作区
            </button>
          </div>
        </div>

        {/* 卡片 6 */}
        <div className="glass-panel rounded-sm p-5 hover:border-primary/40 transition-all group flex flex-col border border-outline-variant/10">
          <div className="flex justify-between items-start mb-4">
            <div className="flex flex-col">
              <span className="text-[10px] font-headline text-primary uppercase tracking-tighter mb-1">Creative</span>
              <h4 className="text-lg font-headline font-bold text-on-surface group-hover:text-primary transition-colors">自动视频剪辑与发布</h4>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-[10px] text-on-surface-variant uppercase">成功率</span>
              <span className="text-xs font-mono text-secondary-container">94.2%</span>
            </div>
          </div>
          <div className="bg-surface-container-lowest h-28 rounded-sm mb-5 relative flex items-center justify-center border border-outline-variant/5">
            <div className="absolute inset-0 grid-overlay opacity-10"></div>
            <div className="flex items-center gap-1">
              <div className="w-12 h-12 rounded border border-outline-variant/30 bg-surface-container flex items-center justify-center">
                <span className="material-symbols-outlined text-primary text-xl">video_library</span>
              </div>
              <span className="material-symbols-outlined text-stone-600">fast_forward</span>
              <div className="w-12 h-12 rounded border border-outline-variant/30 bg-surface-container flex items-center justify-center">
                <span className="material-symbols-outlined text-secondary text-xl">upload</span>
              </div>
            </div>
          </div>
          <p className="text-xs text-on-surface-variant mb-6 line-clamp-2">自动剪辑直播回放高光时刻，添加字幕和背景音乐，并分发至抖音、B站、YouTube。</p>
          <div className="mt-auto pt-4 border-t border-outline-variant/10 flex items-center justify-between">
            <div className="flex -space-x-2">
              <div className="w-6 h-6 rounded-full border border-surface bg-red-900"></div>
              <span className="text-[10px] text-on-surface-variant flex items-center ml-4">+622 次使用</span>
            </div>
            <button className="bg-surface-container-highest text-on-surface text-[10px] font-headline uppercase tracking-widest px-3 py-1.5 hover:bg-primary hover:text-on-primary transition-all">
              克隆至工作区
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkflowMarket;