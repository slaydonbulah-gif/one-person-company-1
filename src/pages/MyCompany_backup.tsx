import React, { useState, useEffect, useRef } from 'react';

const MyCompany: React.FC = () => {
  const [rotationAngle, setRotationAngle] = useState(0);
  const [selectedCardIndex, setSelectedCardIndex] = useState<number | null>(null);
  const [isRotationPaused, setIsRotationPaused] = useState(false);
  const animationRef = useRef<number>();

  // 自动旋转效果
  useEffect(() => {
    if (isRotationPaused) {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
        animationRef.current = undefined;
      }
      return;
    }

    let lastTime = 0;
    const rotateSpeed = 0.08;
    
    const animate = (time: number) => {
      if (!lastTime) lastTime = time;
      const delta = time - lastTime;
      lastTime = time;
      
      setRotationAngle(prev => (prev + rotateSpeed * delta) % 360);
      
      animationRef.current = requestAnimationFrame(animate);
    };
    
    animationRef.current = requestAnimationFrame(animate);
    
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isRotationPaused]);

  const handleCardMouseEnter = () => {
    setIsRotationPaused(true);
  };

  const handleCardMouseLeave = () => {
    setIsRotationPaused(false);
  };

  const handleCardClick = (index: number) => {
    const cardAngle = (360 / 7) * index;
    const targetRotation = (-cardAngle + 360) % 360;
    
    setRotationAngle(targetRotation);
    setSelectedCardIndex(index);
    setIsRotationPaused(true);
    
    setTimeout(() => {
      setSelectedCardIndex(null);
      setIsRotationPaused(false);
    }, 5000);
  };

  const prevCard = () => {
    setSelectedCardIndex(null);
    setRotationAngle(prev => (prev - 360/7) % 360);
  };

  const nextCard = () => {
    setSelectedCardIndex(null);
    setRotationAngle(prev => (prev + 360/7) % 360);
  };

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
        <div className="flex-1 flex flex-col items-center justify-center p-8">
          {/* 标题区域 */}
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">我的AI团队</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              基于Uiverse 3D旋转设计的团队展示。鼠标悬停暂停旋转，点击卡片可正面朝向查看详情。
            </p>
          </div>

          {/* 3D旋转容器 */}
          <div className="carousel-container">
            {/* 旋转控制按钮 */}
            <button 
              onClick={prevCard}
              className="absolute left-8 top-1/2 -translate-y-1/2 z-10 size-12 rounded-full bg-black/50 border border-white/20 hover:border-orange-500/50 flex items-center justify-center"
            >
              <span className="material-symbols-outlined text-white text-2xl">chevron_left</span>
            </button>
            
            <button 
              onClick={nextCard}
              className="absolute right-8 top-1/2 -translate-y-1/2 z-10 size-12 rounded-full bg-black/50 border border-white/20 hover:border-orange-500/50 flex items-center justify-center"
            >
              <span className="material-symbols-outlined text-white text-2xl">chevron_right</span>
            </button>

            {/* 3D旋转环 */}
            <div 
              className="carousel-inner"
              style={{ '--rotation-angle': `${rotationAngle}deg` } as React.CSSProperties}
            >
              {/* 生成7张卡片 */}
              {teamMembers.map((member, index) => (
                <div 
                  key={member.id}
                  className={`carousel-card glass-panel !border-orange-500/50 border-2 rounded-2xl p-4 flex flex-col items-center ${
                    selectedCardIndex === index ? 'selected' : ''
                  } shadow-[0_0_30px_rgba(236,91,19,0.2)]`}
                  style={{ '--index': index.toString() } as React.CSSProperties}
                  onMouseEnter={handleCardMouseEnter}
                  onMouseLeave={handleCardMouseLeave}
                  onClick={() => handleCardClick(index)}
                >
                  {/* 头像区域 */}
                  <div className="w-full aspect-square bg-orange-500/20 rounded-xl mb-4 overflow-hidden relative">
                    <div className="absolute inset-0 bg-gradient-to-t from-orange-500/40 to-transparent"></div>
                    <img 
                      className="w-full h-full object-cover" 
                      src={member.image}
                      alt={member.name}
                    />
                  </div>
                  
                  {/* 姓名和角色 */}
                  <h3 className="text-xl font-bold text-white mb-2">{member.name}</h3>
                  <p className="text-orange-400 text-sm font-medium mb-6">{member.role}</p>
                  
                  {/* 操作按钮 */}
                  <div className="flex gap-6 mt-auto py-2">
                    <button className="text-gray-300 hover:text-orange-400 transition-colors flex flex-col items-center gap-1">
                      <span className="material-symbols-outlined text-xl">chat_bubble</span>
                      <span className="text-[10px] font-bold uppercase">Chat</span>
                    </button>
                    <button className="text-gray-300 hover:text-orange-400 transition-colors flex flex-col items-center gap-1">
                      <span className="material-symbols-outlined text-xl">settings</span>
                      <span className="text-[10px] font-bold uppercase">Config</span>
                    </button>
                    <button className="text-gray-300 hover:text-orange-400 transition-colors flex flex-col items-center gap-1">
                      <span className="material-symbols-outlined text-xl">calendar_month</span>
                      <span className="text-[10px] font-bold uppercase">Schedule</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 底部导航指示器 */}
          <div className="mt-12 flex items-center gap-8">
            <div className="flex gap-2">
              {teamMembers.map((_, index) => (
                <button
                  key={index}
                  onClick={() => handleCardClick(index)}
                  className="size-3 rounded-full bg-white/20 hover:bg-white/40 transition-all"
                />
              ))}
            </div>
            <div className="text-gray-500 text-sm">
              <span className="font-medium">提示：</span>
              点击卡片可正面朝向查看，鼠标悬停可暂停旋转
            </div>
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
            box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
          }
          .glow-border {
            border: 1px solid rgba(236, 91, 19, 0.3);
            box-shadow: 0 0 15px rgba(236, 91, 19, 0.1);
          }
          
          /* Uiverse 3D旋转轮播系统 */
          .carousel-container {
            width: 100%;
            height: 450px;
            position: relative;
            text-align: center;
            display: flex;
            align-items: center;
            justify-content: center;
            overflow: visible;
          }
          
          .carousel-inner {
            --w: 180px;          /* 卡片宽度 - 基于Uiverse原版放大1.8倍 */
            --h: 270px;          /* 卡片高度 - 保持2:3宽高比 */
            --inner-radius: 60px;/* 小圈半径 - 左侧边缘所在位置 */
            --outer-radius: 240px;/* 大圈半径 = 小圈半径 + 卡片宽度 */
            --rotateX: 0deg;     /* 水平旋转，不要倾斜 */
            --perspective: 500px;/* 增强透视效果，让内外圈更明显 */
            --quantity: 7;
            
            position: absolute;
            width: var(--w);
            height: var(--h);
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%) perspective(var(--perspective)) rotateX(var(--rotateX)) rotateY(var(--rotation-angle, 0deg));
            transform-style: preserve-3d;
            transition: transform 0.8s ease-out;
            z-index: 2;
          }
          
          .carousel-card {
            --index: 0;
            position: absolute;
            border-radius: 20px;
            overflow: hidden;
            inset: 0;
            /* 翻书效果：围绕左侧边缘旋转，左侧在小圈，右侧在大圈 */
            transform-origin: left center;
            transform: 
              /* 1. 将卡片左侧边缘移动到内圈位置 */
              translateX(calc(var(--inner-radius) + 50%))
              /* 2. 旋转整个卡片环 */
              rotateY(calc((360deg / var(--quantity)) * var(--index)))
              /* 3. 将卡片放回中心 */
              translateX(calc(-1 * (var(--inner-radius) + 50%)))
              /* 4. 卡片侧身（像翻开的书页） */
              rotateY(-30deg);
            opacity: 1;
            transition: transform 0.6s ease-out, opacity 0.6s ease-out;
            transform-style: preserve-3d;
          }
          
          /* 卡片根据位置调整不透明度，形成3D层次感 - 增强遮挡效果 */
          .carousel-card:nth-child(1) { opacity: 0.05; }
          .carousel-card:nth-child(2) { opacity: 0.2; }
          .carousel-card:nth-child(3) { opacity: 0.5; }
          .carousel-card:nth-child(4) { opacity: 1.0; }
          .carousel-card:nth-child(5) { opacity: 0.5; }
          .carousel-card:nth-child(6) { opacity: 0.2; }
          .carousel-card:nth-child(7) { opacity: 0.05; }
          
          /* 选中状态：高亮显示 */
          .carousel-card.selected {
            /* 保持原有角度，不正面朝向 */
            opacity: 1 !important;
            z-index: 10;
            box-shadow: 0 0 30px rgba(249, 115, 22, 0.5) !important;
            border-color: rgba(236, 91, 19, 0.7) !important;
          }
          
          /* 悬停效果 */
          .carousel-card:hover {
            box-shadow: 0 0 30px rgba(249, 115, 22, 0.3) !important;
          }
        `}</style>
      </main>
    </div>
  );
};

export default MyCompany;