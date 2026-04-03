import React from 'react';

const MyCompany: React.FC = () => {
  const teamMembers = [
    { 
      id: 0, 
      name: '数据科学家', 
      role: '深度数据挖掘与预测',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCmIwRjOZD1o-w-rJC-NyA7ooxpJsykUqpgkUgjb0MXetnqEAOkJIV1hN80hMVg-z3HAJU1bCeInMGN6CCIpyDqc4LJuJMNX6ExMxaXE7leYQ3DaFJm23iJI6DOVLaUolbWn28fa2kJAz4twZcJjekfxsAVPRzDZSwVbMpagsRQrE2mqoyqnl6YNnsp2gCipC4xXEQGZEaLGTPKS191SYhzWm6sKbcv6m_O0MsybiDb3coc_g3PMaWl32BqxAAzG696AZgix1sUUt_t'
    },
    { 
      id: 1, 
      name: 'UI设计师', 
      role: '用户体验与界面设计',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCobM3P-9VVvl4DL3Dfsko5hY5xqnxJzrgqast2-7ZIlqC7gV4ZbXy896P4nkVvmGjSmaj2RZjv4tMUxJSf9u75BRmaDA8ekbpSc9eSxmylSwg7wWD3v4LLzfQ598qgTM3WxjXOF1kNgtaWJ3gkTYWsT9PVqcwyQ0piakB-7Qm32GDzRI9OCbE2E_azvwny6Bq2_-iWyqMicGlypmihT-8ue3J_L3vqqnV-zDV3cobnS3p6sCPVwsaRB60xhvUe9QmX0-hBRd5F__xt'
    },
    { 
      id: 2, 
      name: '产品经理', 
      role: '统筹路线图与需求',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAhH1pajx6a0L-sXEFujC6rXrtBoxP4KGgny4ZBgXACmWXcGaesNfrcol_qWQF5yI7oWd5a2gdPavPiaOT1EBVacJG_CQ_FVXv0sd1fl9knsz5ZY_VA_dYrUpzen5FHqXhPamE7CwlOQJ1PDYtT_Pwq0XqilUrbVzBLmtACTr93r_aPnqhR4rmNvIqHuZLjT3z4ddbOrZ5NKCNPCoX9-wVxJjzFP4qxh8CnmQfIgQP3lmRvXNgTYx1CJPVetw9BVsPo43Nw-afnRutA'
    },
    { 
      id: 3, 
      name: '全栈工程师', 
      role: '前后端开发与部署',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDqT5QD4M0-DajHOxMoO3T-gqR499gHrz_v8Wno9PCkWEf_OaxXwKpwKqFeEknXq2KLTYg3HNMA9PLqRr0eTi_cIX-jbrC0FdChq3g7Jd6yFltwIUFcO_jyl5IEn4XAexETyuxI6z8WAM_XSw89xT8UkYkLs8Ue4_g239Z-DH-x8gYUca_dtBSFuuviQiLEJ9MyPG1mX0QUrEeh9KQje6yzAR7NNtmDrzwL0_MUqna_pEz2sedH7MddZLkP3fhJPFeYyrYlNcVxjht1'
    },
    { 
      id: 4, 
      name: '市场分析师', 
      role: '竞品分析与市场预测',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuALC_hMmLh6UbZsj4xkCEwkFcPHSkHonxSpxSru2dicK-Zq71FNOQ8dClNDa6Ai526DKvVoLmGi2FHviADQ64UQxZsNnpDqKf1rpb_8DhSzEIA0QjuBHUNhs4_SlEJ6LLpNAz451QmIPbPCGxMZTVMfrsaSj_KIxIl2ORhU77hhLJZZ147Ozityqqwqvv1X6_GSBq7cY3PzauJ2uPswCASitJVqpqJRE83PB5LQR0FkSHTrzJyFq1dmt7dK9T64Z5zrYETea9JpCmd-'
    },
    { 
      id: 5, 
      name: '内容策略师', 
      role: '品牌内容与社交媒体',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDO4SqQ7jBbOgvdMz1NEF0e0EaD1YQOalgmxHiAZEkjG-8nX3fxHnp6FyR89Ha64As8mvo-A_WxWjJJTZZiZI3gwXU4XcQiUTsFE1emHPtdT--IIku4RPTIYfrVcvR8mm5C3Iksrtg4WlOaFZR4C9laA1Yiiaz04flZjZfTh1xgQtx-AdOVU2_-RwHykNJCfjjcgC37ARNwjFT6h1uuuoGmYbGr5mPgcywgRtcl8Sn0QsHs-lzErlvwhhU82Jyzrb5Kp11_OP8q4ZxY'
    },
    { 
      id: 6, 
      name: 'DevOps专家', 
      role: '云基础设施与自动化',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDO4SqQ7jBbOgvdMz1NEF0e0EaD1YQOalgmxHiAZEkjG-8nX3fxHnp6FyR89Ha64As8mvo-A_WxWjJJTZZiZI3gwXU4XcQiUTsFE1emHPtdT--IIku4RPTIYfrVcvR8mm5C3Iksrtg4WlOaFZR4C9laA1Yiiaz04flZjZfTh1xgQtx-AdOVU2_-RwHykNJCfjjcgC37ARNwjFT6h1uuuoGmYbGr5mPgcywgRtcl8Sn0QsHs-lzErlvwhhU82Jyzrb5Kp11_OP8q4ZxY'
    }
  ];

  return (
    <div className="flex h-screen w-full overflow-hidden">
      {/* 侧边栏导航 */}
      <aside className="w-64 flex flex-col glass-panel border-r border-white/5 z-20">
        <div className="p-6 flex items-center gap-3">
          <div className="size-8 bg-orange-500 rounded-lg flex items-center justify-center">
            <span className="material-symbols-outlined text-white">rocket_launch</span>
          </div>
          <div>
            <h1 className="text-lg font-bold text-white leading-none">一人公司</h1>
            <span className="text-[10px] text-orange-400 uppercase tracking-widest">ONE-PERSON PLATFORM</span>
          </div>
        </div>
        <nav className="flex-1 px-4 space-y-2 mt-4">
          <a className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-white/5 hover:text-white transition-all" href="#">
            <span className="material-symbols-outlined">dashboard</span>
            <span className="text-sm font-medium">控制面板</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-white/5 hover:text-white transition-all" href="#">
            <span className="material-symbols-outlined">account_tree</span>
            <span className="text-sm font-medium">节点管理</span>
          </a>
          <div className="h-px bg-white/10 my-4"></div>
          <a className="flex items-center gap-3 px-4 py-3 rounded-xl bg-orange-500/20 border border-orange-500/30 text-white" href="#">
            <span className="material-symbols-outlined text-orange-400">business_center</span>
            <span className="text-sm font-medium">我的公司</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-white/5 hover:text-white transition-all" href="#">
            <span className="material-symbols-outlined">group</span>
            <span className="text-sm font-medium">角色市场</span>
          </a>
        </nav>
      </aside>

      {/* 主内容区域 */}
      <main className="flex-1 flex flex-col relative">
        {/* 页面头部 - 简化版 */}
        <header className="h-14 flex items-center justify-between px-8 border-b border-white/10">
          <div className="flex items-center gap-4">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-widest">我的公司 / 团队概览</span>
          </div>
          <div className="flex items-center gap-6">
            <div className="relative">
              <span className="material-symbols-outlined text-gray-400 hover:text-white cursor-pointer">notifications</span>
              <span className="absolute -top-1 -right-1 size-2 bg-orange-500 rounded-full"></span>
            </div>
          </div>
        </header>

        {/* 3D旋转卡片区域 */}
        <div className="flex-1 flex flex-col items-center justify-center p-8 relative">
          {/* 标题区域 - 参考HTML版本，绝对定位在左上角 */}
          <div className="absolute top-0 left-0">
            <h2 className="text-4xl font-black text-white mb-2">我的 AI 团队</h2>
            <p className="text-gray-400">管理您的 3D 虚拟业务协作部门</p>
          </div>

          {/* 3D旋转容器 - 使用CSS动画方案 */}
          <div className="card-3d">
            {/* 生成7张卡片 */}
            {teamMembers.map((member, index) => (
              <div 
                key={member.id}
                className="card-3d-item"
              >
                <div className="glass-panel !border-orange-500/50 border-2 rounded-2xl p-2 flex flex-col items-center justify-between shadow-[0_0_30px_rgba(236,91,19,0.2)] w-full h-full">
                  {/* 头像区域 - 更小的正方形 */}
                  <div className="w-20 h-20 bg-orange-500/20 rounded-lg mb-2 overflow-hidden relative mx-auto mt-2">
                    <div className="absolute inset-0 bg-gradient-to-t from-orange-500/40 to-transparent"></div>
                    <img 
                      className="w-full h-full object-cover" 
                      src={member.image}
                      alt={member.name}
                    />
                  </div>
                  
                  {/* 姓名和角色 - 进一步减小 */}
                  <div className="text-center px-1 flex-1 flex flex-col justify-center">
                    <h3 className="text-sm font-medium text-white mb-0.5 leading-tight">{member.name}</h3>
                    <p className="text-slate-400 text-[10px] leading-tight">{member.role}</p>
                  </div>
                  
                  {/* 操作按钮 - 进一步减小 */}
                  <div className="flex justify-center gap-1.5 pb-1">
                    <button className="text-slate-500 hover:text-orange-400 transition-colors flex flex-col items-center">
                      <span className="material-symbols-outlined text-xs">chat_bubble</span>
                      <span className="text-[7px] font-bold uppercase tracking-tight">Chat</span>
                    </button>
                    <button className="text-slate-500 hover:text-orange-400 transition-colors flex flex-col items-center">
                      <span className="material-symbols-outlined text-xs">settings</span>
                      <span className="text-[7px] font-bold uppercase tracking-tight">Config</span>
                    </button>
                    <button className="text-slate-500 hover:text-orange-400 transition-colors flex flex-col items-center">
                      <span className="material-symbols-outlined text-xs">calendar_month</span>
                      <span className="text-[7px] font-bold uppercase tracking-tight">Schedule</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* 底部导航指示器 */}
          <div className="mt-12 flex items-center gap-8">
            <div className="flex gap-2">
              {teamMembers.map((_, index) => (
                <div
                  key={index}
                  className="size-3 rounded-full bg-white/20"
                />
              ))}
            </div>
            <div className="text-gray-500 text-sm">
              <span className="font-medium">提示：</span>
              基于CSS动画的3D旋转效果，悬停可暂停
            </div>
          </div>
        </div>

        {/* 背景星云效果 */}
        <div className="absolute inset-0 pointer-events-none z-[-1] overflow-hidden">
          <div className="absolute top-1/4 left-1/4 size-[500px] bg-purple-600/10 blur-[120px] rounded-full"></div>
          <div className="absolute bottom-1/4 right-1/4 size-[600px] bg-blue-600/10 blur-[120px] rounded-full"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-full opacity-20" 
               style={{backgroundImage: 'radial-gradient(white 1px, transparent 1px)', backgroundSize: '50px 50px'}}>
          </div>
        </div>

        {/* 内联样式 - 基于Uiverse原版比例 */}
        <style>{`
          html, body {
            background-color: #120a07;
            background-image: 
              radial-gradient(circle at 20% 30%, rgba(76, 29, 149, 0.15) 0%, transparent 50%),
              radial-gradient(circle at 80% 70%, rgba(30, 58, 138, 0.15) 0%, transparent 50%);
            background-attachment: fixed;
            color: #e5e7eb;
            margin: 0;
            min-height: 100vh;
            font-family: 'Public Sans', sans-serif;
          }
          
          .glass-panel {
            background: rgba(255, 255, 255, 0.03);
            backdrop-filter: blur(12px);
            border: 1px solid rgba(255, 255, 255, 0.1);
            box-shadow: 
              0 8px 32px 0 rgba(0, 0, 0, 0.5),
              0 0 0 1px rgba(255, 255, 255, 0.05) inset,
              0 2px 4px rgba(0, 0, 0, 0.1) inset;
          }
          .glow-border {
            border: 1px solid rgba(236, 91, 19, 0.3);
            box-shadow: 0 0 15px rgba(236, 91, 19, 0.1);
          }
          
          /* CSS动画3D旋转系统 - 基于用户提供的代码 */
          @keyframes autoRun3d { 
            from { transform: perspective(800px) rotateY(-360deg); } 
            to { transform: perspective(800px) rotateY(0deg); } 
          } 
          
          .card-3d { 
            position: relative; 
            width: 100%;
            height: 450px;
            transform-style: preserve-3d; 
            transform: perspective(800px); 
            animation: autoRun3d 20s linear infinite; 
            will-change: transform; 
            display: flex;
            align-items: center;
            justify-content: center;
          } 
          
          .card-3d-item { 
            position: absolute; 
            width: 180px; 
            height: 270px; 
            background-color: transparent;
            border-radius: 20px;
            top: 50%; 
            left: 50%; 
            transform-origin: center center; 
            transition-duration: 200ms; 
            will-change: transform; 
          } 
          
          .card-3d:hover { 
            animation-play-state: paused !important; 
          } 
          
          .card-3d:hover .card-3d-item { 
            animation-play-state: paused !important; 
          } 
          
          /* 7张卡片的位置 - 每张间隔51.43度，使用原始半径250px */
          .card-3d-item:nth-child(1) { transform: translate(-50%, -50%) rotateY(0deg) translateZ(250px); } 
          .card-3d-item:nth-child(2) { transform: translate(-50%, -50%) rotateY(51.43deg) translateZ(250px); } 
          .card-3d-item:nth-child(3) { transform: translate(-50%, -50%) rotateY(102.86deg) translateZ(250px); } 
          .card-3d-item:nth-child(4) { transform: translate(-50%, -50%) rotateY(154.29deg) translateZ(250px); } 
          .card-3d-item:nth-child(5) { transform: translate(-50%, -50%) rotateY(205.72deg) translateZ(250px); } 
          .card-3d-item:nth-child(6) { transform: translate(-50%, -50%) rotateY(257.15deg) translateZ(250px); } 
          .card-3d-item:nth-child(7) { transform: translate(-50%, -50%) rotateY(308.58deg) translateZ(250px); }
          
          /* 卡片悬停效果 - 增强空间感 */
          .card-3d-item:hover .glass-panel {
            box-shadow: 
              0 12px 40px rgba(249, 115, 22, 0.4),
              0 0 0 1px rgba(255, 255, 255, 0.1) inset,
              0 4px 8px rgba(0, 0, 0, 0.2) inset !important;
            border-color: rgba(236, 91, 19, 0.7) !important;
            transform: translateZ(10px);
            transition: all 0.3s ease-out;
          }
          
          /* 为不同位置的卡片添加深度感 - 使用滤镜阴影增强3D效果 */
          .card-3d-item {
            filter: drop-shadow(0 4px 6px rgba(0, 0, 0, 0.2));
          }
          
          /* 根据卡片位置调整阴影强度（模拟光源在右上方） */
          .card-3d-item:nth-child(1) { filter: drop-shadow(2px 4px 8px rgba(0, 0, 0, 0.25)); }
          .card-3d-item:nth-child(2) { filter: drop-shadow(3px 5px 10px rgba(0, 0, 0, 0.22)); }
          .card-3d-item:nth-child(3) { filter: drop-shadow(4px 6px 12px rgba(0, 0, 0, 0.2)); }
          .card-3d-item:nth-child(4) { filter: drop-shadow(5px 8px 15px rgba(0, 0, 0, 0.18)); }
          .card-3d-item:nth-child(5) { filter: drop-shadow(4px 6px 12px rgba(0, 0, 0, 0.2)); }
          .card-3d-item:nth-child(6) { filter: drop-shadow(3px 5px 10px rgba(0, 0, 0, 0.22)); }
          .card-3d-item:nth-child(7) { filter: drop-shadow(2px 4px 8px rgba(0, 0, 0, 0.25)); }
        `}</style>
      </main>
    </div>
  );
};

export default MyCompany;