import React, { useState, useEffect, useRef } from 'react';

const MyCompany: React.FC = () => {
  // 状态管理
  const [rotationAngle, setRotationAngle] = useState(0); // 当前旋转角度
  const [isDragging, setIsDragging] = useState(false); // 是否正在拖动
  const [lastMouseX, setLastMouseX] = useState(0); // 上次鼠标X位置
  const [autoRotate, setAutoRotate] = useState(true); // 是否自动旋转
  const containerRef = useRef<HTMLDivElement>(null);

  // 团队成员数据 - 基于HTML中的7张卡片
  const teamMembers = [
    {
      id: 1,
      name: "数据科学家",
      role: "深度数据挖掘与预测",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCmIwRjOZD1o-w-rJC-NyA7ooxpJsykUqpgkUgjb0MXetnqEAOkJIV1hN80hMVg-z3HAJU1bCeInMGN6CCIpyDqc4LJuJMNX6ExMxaXE7leYQ3DaFJm23iJI6DOVLaUolbWn28fa2kJAz4twZcJjekfxsAVPRzDZSwVbMpagsRQrE2mqoyqnl6YNnsp2gCipC4xXEQGZEaLGTPKS191SYhzWm6sKbcv6m_O0MsybiDb3coc_g3PMaWl32BqxAAzG696AZgix1sUUt_t",
      grayscale: true,
      opacity: 0.5
    },
    {
      id: 2,
      name: "市场专家",
      role: "制定智能营销策略",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDCJKYsUwSHJ9Us5N5KPxem0i7GCL9JQf6DUeTERPa6N5osyNikCiU4JpdqOu8qjOsacIXgTIOEZT8KVb5nzZLvXIyw21L6HnmUo9asJKuyTzqOxGXTBVAeA2QxrlANYOiASLCHJWproa6Fr9m1qrJ6I22I3um48Stw9r9F-inc25zdTNk47HESJxF4tHq5jaMJII4MzWhs_XI7xF1s3x-F506hg7_XNPcqUEiVcHaYhuekTp3w2CBN1dt8FCirMge-bOGgfa0mcg7X"
    },
    {
      id: 3,
      name: "产品经理",
      role: "统筹路线图与需求",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCobM3P-9VVvl4DL3Dfsko5hY5xqnxJzrgqast2-7ZIlqC7gV4ZbXy896P4nkVvmGjSmaj2RZjv4tMUxJSf9u75BRmaDA8ekbpSc9eSxmylSwg7wWD3v4LLzfQ598qgTM3WxjXOF1kNgtaWJ3gkTYWsT9PVqcwyQ0piakB-7Qm32GDzRI9OCbE2E_azvwny6Bq2_-iWyqMicGlypmihT-8ue3J_L3vqqnV-zDV3cobnS3p6sCPVwsaRB60xhvUe9QmX0-hBRd5F__xt"
    },
    {
      id: 4,
      name: "AI 工程师",
      role: "负责核心模型优化与部署",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAhH1pajx6a0L-sXEFujC6rXrtBoxP4KGgny4ZBgXACmWXcGaesNfrcol_qWQF5yI7oWd5a2gdPavPiaOT1EBVacJG_CQ_FVXv0sd1fl9knsz5ZY_VA_dYrUpzen5FHqXhPamE7CwlOQJ1PDYtT_Pwq0XqilUrbVzBLmtACTr93r_aPnqhR4rmNvIqHuZLjT3z4ddbOrZ5NKCNPCoX9-wVxJjzFP4qxh8CnmQfIgQP3lmRvXNgTYx1CJPVetw9BVsPo43Nw-afnRutA",
      isCenter: true
    },
    {
      id: 5,
      name: "交互设计师",
      role: "打造极致用户体验",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDqT5QD4M0-DajHOxMoO3T-gqR499gHrz_v8Wno9PCkWEf_OaxXwKpwKqFeEknXq2KLTYg3HNMA9PLqRr0eTi_cIX-jbrC0FdChq3g7Jd6yFltwIUFcO_jyl5IEn4XAexETyuxI6z8WAM_XSw89xT8UkYkLs8Ue4_g239Z-DH-x8gYUca_dtBSFuuviQiLEJ9MyPG1mX0QUrEeh9KQje6yzAR7NNtmDrzwL0_MUqna_pEz2sedH7MddZLkP3fhJPFeYyrYlNcVxjht1"
    },
    {
      id: 6,
      name: "销售教练",
      role: "提升团队销售转化",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuALC_hMmLh6UbZsj4xkCEwkFcPHSkHonxSpxSru2dicK-Zq71FNOQ8dClNDa6Ai526DKvVoLmGi2FHviADQ64UQxZsNnpDqKf1rpb_8DhSzEIA0QjuBHUNhs4_SlEJ6LLpNAz451QmIPbPCGxMZTVMfrsaSj_KIxIl2ORhU77hhLJZZ147Ozityqqwqvv1X6_GSBq7cY3PzauJ2uPswCASitJVqpqJRE83PB5LQR0FkSHTrzJyFq1dmt7dK9T64Z5zrYETea9JpCmd-"
    },
    {
      id: 7,
      name: "财务助手",
      role: "精准财务分析预测",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDO4SqQ7jBbOgvdMz1NEF0e0EaD1YQOalgmxHiAZEkjG-8nX3fxHnp6FyR89Ha64As8mvo-A_WxWjJJTZZiZI3gwXU4XcQiUTsFE1emHPtdT--IIku4RPTIYfrVcvR8mm5C3Iksrtg4WlOaFZR4C9laA1Yiiaz04flZjZfTh1xgQtx-AdOVU2_-RwHykNJCfjjcgC37ARNwjFT6h1uuuoGmYbGr5mPgcywgRtcl8Sn0QsHs-lzErlvwhhU82Jyzrb5Kp11_OP8q4ZxY",
      grayscale: true,
      opacity: 0.5
    }
  ];

  // 自动旋转效果
  useEffect(() => {
    if (!autoRotate) return;
    
    const interval = setInterval(() => {
      setRotationAngle(prev => prev - 0.6); // 30秒一圈的慢速自动旋转
    }, 50);
    
    return () => clearInterval(interval);
  }, [autoRotate]);

  // 处理鼠标按下开始拖动
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setLastMouseX(e.clientX);
    setAutoRotate(false); // 拖动时暂停自动旋转
  };

  // 处理鼠标移动进行旋转
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    
    const deltaX = e.clientX - lastMouseX;
    const sensitivity = 0.5; // 旋转灵敏度
    setRotationAngle(prev => prev + deltaX * sensitivity);
    setLastMouseX(e.clientX);
  };

  // 处理鼠标释放结束拖动
  const handleMouseUp = () => {
    setIsDragging(false);
    // 不立即恢复自动旋转，让用户有时间查看
    setTimeout(() => {
      if (!isDragging) {
        setAutoRotate(true);
      }
    }, 3000);
  };

  // 计算卡片变换样式
  const getCardTransform = (index: number) => {
    const anglePerCard = 360 / 7;
    const baseAngle = anglePerCard * index + rotationAngle;
    
    // 根据角度计算3D位置
    // 半径：中心卡片250px，两侧逐渐减小
    const radius = 250;
    
    // 计算XZ坐标
    const rad = (baseAngle * Math.PI) / 180;
    const x = Math.sin(rad) * radius;
    const z = Math.cos(rad) * radius;
    const rotateY = -baseAngle;
    
    // 根据Z深度调整透明度和缩放
    const depthFactor = (z + radius) / (2 * radius); // 0到1
    const opacity = 0.1 + depthFactor * 0.9;
    const scale = 0.7 + depthFactor * 0.3;
    
    return {
      transform: `translateX(${x}px) translateZ(${z}px) rotateY(${rotateY}deg) scale(${scale})`,
      opacity: opacity,
      zIndex: Math.round(z) // Z值越大的卡片层级越高
    };
  };

  // 获取中心卡片索引（最接近正面的卡片）
  const getCenterCardIndex = () => {
    const anglePerCard = 360 / 7;
    let minDiff = Infinity;
    let centerIndex = 0;
    
    for (let i = 0; i < 7; i++) {
      const cardAngle = (anglePerCard * i + rotationAngle) % 360;
      const diff = Math.abs(cardAngle);
      if (diff < minDiff) {
        minDiff = diff;
        centerIndex = i;
      }
    }
    
    return centerIndex;
  };

  const centerCardIndex = getCenterCardIndex();

  return (
    <div className="flex h-screen w-full overflow-hidden">
      {/* Sidebar Navigation - 保持原样 */}
      <aside className="w-64 flex flex-col glass-panel border-r border-white/5 z-20">
        <div className="p-6 flex items-center gap-3">
          <div className="size-8 bg-primary rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(236,91,19,0.4)]">
            <span className="material-symbols-outlined text-white">rocket_launch</span>
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white leading-none">一人公司</h1>
            <span className="text-[10px] text-primary uppercase tracking-widest font-semibold">ONE-PERSON PLATFORM</span>
          </div>
        </div>
        <nav className="flex-1 px-4 space-y-2 mt-4">
          <a className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-white/5 hover:text-white transition-all group" href="#">
            <span className="material-symbols-outlined group-hover:text-primary">dashboard</span>
            <span className="text-sm font-medium">控制面板</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-white/5 hover:text-white transition-all group" href="#">
            <span className="material-symbols-outlined group-hover:text-blue-400">account_tree</span>
            <span className="text-sm font-medium">节点管理</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-white/5 hover:text-white transition-all group" href="#">
            <span className="material-symbols-outlined group-hover:text-purple-400">memory</span>
            <span className="text-sm font-medium">自动化工作流</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-white/5 hover:text-white transition-all group" href="#">
            <span className="material-symbols-outlined group-hover:text-cyan-400">monitoring</span>
            <span className="text-sm font-medium">数据分析</span>
          </a>
          <div className="h-px bg-white/5 my-4"></div>
          <a className="flex items-center gap-3 px-4 py-3 rounded-xl bg-primary/20 border border-primary/30 text-white transition-all" href="#">
            <span className="material-symbols-outlined text-primary">business_center</span>
            <span className="text-sm font-medium">我的公司</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-white/5 hover:text-white transition-all group" href="#">
            <span className="material-symbols-outlined group-hover:text-blue-400">group</span>
            <span className="text-sm font-medium">角色市场</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-white/5 hover:text-white transition-all group" href="#">
            <span className="material-symbols-outlined group-hover:text-emerald-400">psychology</span>
            <span className="text-sm font-medium">技能市场</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-white/5 hover:text-white transition-all group" href="#">
            <span className="material-symbols-outlined group-hover:text-purple-400">hub</span>
            <span className="text-sm font-medium">工作流市场</span>
          </a>
        </nav>
        <div className="p-4 mt-auto">
          <div className="glass-panel rounded-xl p-4 border-white/10">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-full bg-gradient-to-br from-primary to-purple-600 border border-white/20 overflow-hidden">
                <img alt="User Profile Avatar" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAmQAyo5vd0B846z4bzqYqroVRfsMXAhtFvoAfA7H4ar4UaoLIxDE8D7Tq1KF3DZUyJfIEGebhUdCvWZvAkADS_0bARYhzDD-tQkkFnfrIsbR2al98Yt1VwqLcE1ouaTNIz9Gmrr2TN7FQLwOGzMLzr24LinRIqtd2qdyzwcKNZ2fmmX99aBgOzNHCswFplUY6HvaG4ZEkxZmAxYznrU53zLbD3RkMJ0e_1GRVxeRFZO8IsEJMoo3sgBYJ7_LXyltF2kHtwbS_QxjiX" />
              </div>
              <div className="flex-1 overflow-hidden">
                <p className="text-sm font-bold text-white truncate">首席执行官</p>
                <p className="text-xs text-slate-500 truncate">高级订阅用户</p>
              </div>
              <span className="material-symbols-outlined text-slate-500 text-sm">settings</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col relative">
        {/* Window Header */}
        <header className="h-14 flex items-center justify-between px-8 border-b border-white/5 bg-black/20 backdrop-blur-md">
          <div className="flex items-center gap-4">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest">我的公司 / 团队概览</span>
          </div>
          <div className="flex items-center gap-6">
            <div className="relative">
              <span className="material-symbols-outlined text-slate-400 hover:text-white cursor-pointer transition-colors">notifications</span>
              <span className="absolute -top-1 -right-1 size-2 bg-primary rounded-full border border-[#120a07]"></span>
            </div>
            {/* Window Controls */}
            <div className="flex items-center border-l border-white/10 pl-6 gap-2">
              <button className="size-8 flex items-center justify-center rounded-lg hover:bg-white/5 text-slate-400 transition-colors">
                <span className="material-symbols-outlined text-[18px]">minimize</span>
              </button>
              <button className="size-8 flex items-center justify-center rounded-lg hover:bg-white/5 text-slate-400 transition-colors">
                <span className="material-symbols-outlined text-[18px]">check_box_outline_blank</span>
              </button>
              <button className="size-8 flex items-center justify-center rounded-lg hover:bg-red-500/20 hover:text-red-400 text-slate-400 transition-colors">
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar">
          {/* 3D Carousel Section */}
          <section className="flex-1 flex flex-col items-center justify-center relative min-h-[700px]">
            {/* Page Title */}
            <div className="absolute top-0 left-0">
              <h2 className="text-4xl font-black text-white mb-2">我的 AI 团队</h2>
              <p className="text-slate-400">管理您的 3D 虚拟业务协作部门</p>
            </div>

            {/* Carousel Container */}
            <div 
              className="carousel-container w-full relative flex items-center justify-center mt-12"
              ref={containerRef}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
            >
              {/* 生成7张卡片 */}
              {teamMembers.map((member, index) => {
                const transformStyle = getCardTransform(index);
                const isCenter = centerCardIndex === index;
                
                return (
                  <div 
                    key={member.id}
                    className={`carousel-card absolute w-64 h-96 glass-panel rounded-2xl p-6 flex flex-col items-center ${
                      isCenter ? '!border-primary/50 border-2 shadow-[0_0_50px_rgba(236,91,19,0.2)]' : ''
                    }`}
                    style={{
                      transform: transformStyle.transform,
                      opacity: transformStyle.opacity,
                      zIndex: transformStyle.zIndex,
                      transition: isDragging ? 'none' : 'transform 0.8s ease-out, opacity 0.8s ease-out'
                    }}
                  >
                    <div className={`w-full aspect-square ${member.isCenter ? 'bg-primary/20' : 'bg-primary/10'} rounded-xl mb-4 overflow-hidden relative`}>
                      {member.isCenter && (
                        <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent"></div>
                      )}
                      <img 
                        className={`w-full h-full object-cover ${member.grayscale ? 'grayscale' : ''}`}
                        src={member.image}
                        alt={member.name}
                        style={{ opacity: member.opacity || 1 }}
                      />
                    </div>
                    <h3 className={`${isCenter ? 'text-2xl font-black text-white' : 'text-lg font-bold text-white'} mb-1`}>
                      {member.name}
                    </h3>
                    <p className={`${isCenter ? 'text-primary text-sm font-medium mb-8' : 'text-slate-400 text-xs text-center mb-6'}`}>
                      {member.role}
                    </p>
                    
                    {isCenter && (
                      <div className="flex gap-8 mt-auto py-2">
                        <button className="text-white hover:text-primary transition-colors flex flex-col items-center gap-1">
                          <span className="material-symbols-outlined text-2xl">chat_bubble</span>
                          <span className="text-[10px] font-bold uppercase">Chat</span>
                        </button>
                        <button className="text-white hover:text-primary transition-colors flex flex-col items-center gap-1">
                          <span className="material-symbols-outlined text-2xl">settings</span>
                          <span className="text-[10px] font-bold uppercase">Config</span>
                        </button>
                        <button className="text-white hover:text-primary transition-colors flex flex-col items-center gap-1">
                          <span className="material-symbols-outlined text-2xl">calendar_month</span>
                          <span className="text-[10px] font-bold uppercase">Schedule</span>
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Navigation Controls */}
            <div className="flex items-center gap-12 mt-12 z-30">
              <button 
                className="size-12 rounded-full border border-primary/40 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all"
                onClick={() => setRotationAngle(prev => prev + 51.43)} // 51.43 = 360/7
              >
                <span className="material-symbols-outlined">chevron_left</span>
              </button>
              
              <div className="flex gap-2">
                {teamMembers.map((_, index) => (
                  <div 
                    key={index}
                    className={`w-2 h-2 rounded-full ${
                      centerCardIndex === index ? 'w-8 bg-primary' : 'bg-primary/30'
                    }`}
                  ></div>
                ))}
              </div>
              
              <button 
                className="size-12 rounded-full border border-primary/40 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all"
                onClick={() => setRotationAngle(prev => prev - 51.43)} // 51.43 = 360/7
              >
                <span className="material-symbols-outlined">chevron_right</span>
              </button>
            </div>
          </section>
        </div>

        {/* Background Nebula Effect Overlay */}
        <div className="absolute inset-0 pointer-events-none z-[-1] overflow-hidden">
          <div className="absolute top-1/4 left-1/4 size-[500px] bg-purple-600/10 blur-[120px] rounded-full"></div>
          <div className="absolute bottom-1/4 right-1/4 size-[600px] bg-blue-600/10 blur-[120px] rounded-full"></div>
          <div 
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-full opacity-20"
            style={{
              backgroundImage: 'radial-gradient(white 1px, transparent 1px)',
              backgroundSize: '50px 50px'
            }}
          ></div>
        </div>
      </main>

      {/* 内联样式 - 保持与HTML一致 */}
      <style>{`
        body {
          background-color: #120a07;
          background-image: 
            radial-gradient(circle at 20% 30%, rgba(76, 29, 149, 0.15) 0%, transparent 50%),
            radial-gradient(circle at 80% 70%, rgba(30, 58, 138, 0.15) 0%, transparent 50%);
          background-attachment: fixed;
        }
        
        .glass-panel {
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
        }
        
        .carousel-container {
          perspective: 1200px;
          height: 500px;
        }
        
        .carousel-card {
          transition: transform 0.8s ease-out, opacity 0.8s ease-out;
          transform-style: preserve-3d;
        }
      `}</style>
    </div>
  );
};

export default MyCompany;