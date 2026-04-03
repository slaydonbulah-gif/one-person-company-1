import React, { useState, useRef, useEffect } from 'react';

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

  // 状态管理
  const [rotationAngle, setRotationAngle] = useState(0); // 当前旋转角度
  const [isDragging, setIsDragging] = useState(false); // 是否正在拖动
  const [lastMouseX, setLastMouseX] = useState(0); // 上次鼠标X位置
  const [selectedCardIndex, setSelectedCardIndex] = useState<number | null>(null); // 选中卡片索引
  const [autoRotate, setAutoRotate] = useState(true); // 是否自动旋转
  const containerRef = useRef<HTMLDivElement>(null);
  const hoverTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null); // 悬停防抖定时器

  // 自动旋转效果
  useEffect(() => {
    if (!autoRotate) return;
    
    const interval = setInterval(() => {
      setRotationAngle(prev => prev - 0.6); // 30秒一圈的慢速自动旋转
    }, 50);
    
    return () => clearInterval(interval);
  }, [autoRotate]);

  // 组件卸载时清理定时器
  useEffect(() => {
    return () => {
      if (hoverTimerRef.current) {
        clearTimeout(hoverTimerRef.current);
      }
    };
  }, []);

  // 处理鼠标按下开始拖动
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setLastMouseX(e.clientX);
    setAutoRotate(false); // 拖动时暂停自动旋转
    
    // 清除悬停定时器，避免拖动时触发放大
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  };

  // 处理鼠标移动进行旋转
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    
    const deltaX = e.clientX - lastMouseX;
    const sensitivity = 0.5; // 旋转灵敏度（提高使滑动更顺滑）
    setRotationAngle(prev => prev + deltaX * sensitivity);
    setLastMouseX(e.clientX);
  };

  // 处理鼠标释放结束拖动
  const handleMouseUp = () => {
    setIsDragging(false);
    // 注意：不在这里恢复自动旋转，由悬停逻辑控制
  };

  // 处理卡片悬停：自动转到第一张并放大（带防抖）
  const handleCardMouseEnter = (index: number) => {
    // 清除之前的定时器
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
    }
    
    // 设置新的定时器，250ms后执行放大
    hoverTimerRef.current = setTimeout(() => {
      setSelectedCardIndex(index);
      setAutoRotate(false); // 悬停时暂停自动旋转
      
      // 计算需要旋转的角度使该卡片转到正面（0度）
      // 每张卡片间隔51.43度
      const targetAngle = (360 / 7) * index;
      setRotationAngle(-targetAngle);
    }, 200); // 200ms延迟，快速滑动不会触发放大
  };

  // 处理鼠标离开卡片区域
  const handleCardMouseLeave = () => {
    // 清除悬停定时器
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
    
    // 注意：这里不立即取消选中状态，保持点击选中的卡片
    // 只在没有点击选中且没有拖动时，恢复自动旋转
    if (selectedCardIndex === null && !isDragging) {
      setAutoRotate(true);
    }
  };

  // 处理点点点点击
  const handleDotClick = (index: number) => {
    // 清除悬停定时器
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
    
    // 设置选中状态
    setSelectedCardIndex(index);
    setAutoRotate(false); // 点击时暂停自动旋转
    
    // 计算需要旋转的角度使该卡片转到正面（0度）
    const targetAngle = (360 / 7) * index;
    setRotationAngle(-targetAngle);
  };

  // 计算卡片变换样式
  const getCardTransform = (index: number) => {
    const anglePerCard = 360 / 7;
    const baseAngle = anglePerCard * index;
    
    // 基础变换：在圆形轨道上定位
    let transform = `translate(-50%, -50%) rotateY(${baseAngle}deg) translateZ(250px)`;
    
    // 如果是选中卡片，放大并稍微前移
    if (selectedCardIndex === index) {
      transform += ` scale(1.15) translateZ(20px)`;
    }
    
    return { transform };
  };

  return (
    <div className="container flex h-screen w-full overflow-hidden relative">
      {/* 星空背景 */}
      <div id="stars" className="absolute inset-0 pointer-events-none z-[-2]"></div>
      <div id="stars2" className="absolute inset-0 pointer-events-none z-[-2]"></div>
      <div id="stars3" className="absolute inset-0 pointer-events-none z-[-2]"></div>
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
        <header className="h-12 flex items-center justify-between px-8 border-b border-white/10">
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
          <div className="absolute top-6 left-6">
            <h2 className="text-3xl font-bold text-white mb-1">我的 AI 团队</h2>
            <p className="text-gray-400 text-sm">AI赋能一人公司，智能体协同创造无限价值</p>
          </div>

          {/* 3D旋转容器 - 支持滑动交互 */}
          <div 
            className="card-3d"
            ref={containerRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            style={{ 
              transform: `perspective(800px) rotateY(${rotationAngle}deg)`,
              cursor: isDragging ? 'grabbing' : 'grab'
            }}
          >
            {/* 生成7张卡片 */}
            {teamMembers.map((member, index) => (
              <div 
                key={member.id}
                className="card-3d-item"
                style={getCardTransform(index)}
                onMouseEnter={() => handleCardMouseEnter(index)}
                onMouseLeave={handleCardMouseLeave}
              >
                <div className="glass-panel !border-orange-500/50 border-2 rounded-2xl p-2 flex flex-col items-center justify-between shadow-[0_0_30px_rgba(236,91,19,0.2)] w-full h-full">
                  {/* 头像区域 - 进一步放大正方形 */}
                  <div className="w-32 h-32 bg-orange-500/20 rounded-lg mb-3 overflow-hidden relative mx-auto mt-3">
                    <div className="absolute inset-0 bg-gradient-to-t from-orange-500/40 to-transparent"></div>
                    <img 
                      className="w-full h-full object-cover" 
                      src={member.image}
                      alt={member.name}
                    />
                  </div>
                  
                  {/* 姓名和角色 - 文字下移 */}
                  <div className="text-center px-1 mt-2">
                    <h3 className="text-sm font-medium text-white mb-1 leading-tight">{member.name}</h3>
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
          <div className="mt-12 flex justify-center">
            <div className="flex gap-2">
              {teamMembers.map((_, index) => (
                <div
                  key={index}
                  className={`size-2 rounded-full cursor-pointer transition-all duration-200 ${
                    selectedCardIndex === index 
                      ? 'bg-orange-500 scale-125' 
                      : 'bg-white/20 hover:bg-white/40'
                  }`}
                  onClick={() => handleDotClick(index)}
                  title={`切换到第 ${index + 1} 个角色`}
                />
              ))}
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
          /* 星空背景容器 */
          .container {
            height: 100%;
            width: 100%;
            overflow: hidden;
            position: relative;
          }
          
          #stars {
            width: 1px;
            height: 1px;
            background: transparent;
            box-shadow: 
              501px 811px #fff, 1450px 1324px #fff, 1093px 1780px #fff, 1469px 678px #fff,
              904px 741px #fff, 1160px 781px #fff, 1841px 1962px #fff, 1630px 1667px #fff,
              1788px 676px #fff, 367px 1734px #fff, 1343px 156px #fff, 1283px 1142px #fff,
              1062px 378px #fff, 1395px 467px #fff, 1017px 1891px #fff, 137px 1114px #fff,
              1767px 1403px #fff, 1543px 11px #fff, 1078px 181px #fff, 1189px 1574px #fff,
              1697px 1551px #fff, 439px 472px #fff, 1491px 677px #fff, 1364px 599px #fff,
              34px 382px #fff, 1221px 1584px #fff, 1266px 1499px #fff, 169px 1907px #fff,
              1219px 1125px #fff, 659px 18px #fff, 1731px 1959px #fff, 332px 1216px #fff,
              1913px 788px #fff, 80px 712px #fff, 326px 1605px #fff, 574px 1502px #fff,
              473px 1653px #fff, 404px 975px #fff, 322px 1797px #fff, 425px 1321px #fff,
              1121px 1797px #fff, 731px 647px #fff, 891px 1584px #fff, 1523px 109px #fff,
              1379px 244px #fff, 865px 1064px #fff, 493px 956px #fff, 624px 1380px #fff,
              440px 619px #fff, 1630px 767px #fff, 955px 1196px #fff, 62px 729px #fff,
              126px 946px #fff, 1256px 896px #fff, 1444px 256px #fff, 661px 1628px #fff,
              1078px 1716px #fff, 300px 737px #fff, 1734px 413px #fff, 1296px 129px #fff,
              1771px 1678px #fff, 977px 1764px #fff, 1879px 549px #fff, 665px 1531px #fff,
              89px 701px #fff, 1084px 1183px #fff, 1597px 1576px #fff, 1354px 1774px #fff,
              554px 1471px #fff, 1469px 287px #fff, 887px 106px #fff, 1962px 766px #fff,
              638px 805px #fff, 1651px 741px #fff, 1517px 1826px #fff, 24px 1152px #fff,
              507px 558px #fff, 1262px 652px #fff, 246px 1048px #fff, 1077px 421px #fff,
              1866px 1847px #fff, 1986px 1561px #fff, 704px 632px #fff, 1991px 1875px #fff,
              1227px 395px #fff, 45px 1116px #fff, 247px 786px #fff, 890px 607px #fff,
              787px 1235px #fff, 557px 524px #fff, 1582px 1285px #fff, 1725px 1366px #fff,
              952px 747px #fff, 251px 458px #fff, 1500px 1250px #fff, 1999px 1734px #fff,
              1336px 1955px #fff, 1705px 1464px #fff, 728px 697px #fff, 594px 510px #fff,
              1345px 1990px #fff, 1919px 1803px #fff, 1117px 966px #fff, 1629px 97px #fff,
              1046px 1196px #fff, 810px 1092px #fff, 722px 976px #fff, 406px 18px #fff,
              1665px 1860px #fff, 1758px 1628px #fff, 1183px 463px #fff, 564px 239px #fff,
              13px 1767px #fff, 1482px 1472px #fff, 1700px 347px #fff, 1362px 244px #fff,
              1141px 1708px #fff, 22px 885px #fff, 374px 1309px #fff, 1034px 1037px #fff,
              1725px 1086px #fff, 1343px 1921px #fff, 596px 903px #fff, 1061px 478px #fff,
              18px 1409px #fff, 729px 1364px #fff, 264px 911px #fff, 677px 1442px #fff,
              123px 33px #fff, 1303px 646px #fff, 1945px 792px #fff, 1305px 938px #fff,
              918px 1536px #fff, 620px 948px #fff, 183px 646px #fff, 695px 687px #fff,
              881px 272px #fff, 1521px 1212px #fff, 1423px 1022px #fff, 1545px 1271px #fff,
              1393px 348px #fff, 685px 1910px #fff, 1446px 856px #fff, 73px 1201px #fff,
              736px 999px #fff, 673px 796px #fff, 469px 850px #fff, 1912px 142px #fff,
              1278px 664px #fff, 184px 1990px #fff, 1173px 1312px #fff, 782px 1879px #fff,
              323px 1035px #fff, 611px 908px #fff, 565px 1449px #fff, 748px 1713px #fff,
              1047px 490px #fff, 1040px 1872px #fff, 1818px 1659px #fff, 1806px 1327px #fff,
              386px 575px #fff, 1550px 463px #fff, 148px 687px #fff, 651px 1683px #fff,
              1588px 1194px #fff, 1831px 2px #fff, 581px 876px #fff, 1396px 1743px #fff,
              1212px 1810px #fff, 421px 1920px #fff, 658px 1461px #fff, 1859px 1809px #fff,
              1456px 388px #fff, 186px 1627px #fff, 1528px 1145px #fff, 171px 97px #fff,
              674px 1072px #fff, 676px 1052px #fff, 1165px 1131px #fff, 1088px 781px #fff,
              1231px 948px #fff, 330px 257px #fff, 426px 1046px #fff, 549px 652px #fff,
              1338px 74px #fff, 1749px 364px #fff, 931px 369px #fff, 383px 1428px #fff,
              1558px 389px #fff, 927px 133px #fff, 234px 1888px #fff, 1785px 1617px #fff,
              556px 643px #fff, 401px 275px #fff, 406px 1644px #fff, 1253px 1852px #fff,
              1599px 883px #fff, 744px 1721px #fff, 524px 1297px #fff, 1226px 1177px #fff,
              1679px 55px #fff, 874px 1811px #fff, 838px 790px #fff, 1241px 430px #fff,
              1676px 652px #fff, 1191px 568px #fff, 53px 1990px #fff, 1163px 237px #fff,
              61px 223px #fff, 592px 456px #fff, 1844px 271px #fff, 1324px 1488px #fff,
              1373px 717px #fff, 1822px 709px #fff, 1464px 941px #fff, 1445px 1118px #fff,
              991px 1414px #fff, 1964px 1076px #fff, 108px 172px #fff, 641px 1722px #fff,
              1539px 427px #fff, 1697px 45px #fff, 1301px 1353px #fff, 1060px 329px #fff,
              967px 1396px #fff, 493px 301px #fff, 1228px 1406px #fff, 1211px 1653px #fff,
              444px 1822px #fff, 1746px 353px #fff, 1449px 381px #fff, 671px 887px #fff,
              650px 138px #fff, 30px 1839px #fff, 1094px 1405px #fff, 273px 796px #fff,
              1618px 1964px #fff, 1045px 1849px #fff, 1472px 1155px #fff, 1529px 1312px #fff,
              728px 448px #fff, 44px 1908px #fff, 691px 818px #fff, 254px 293px #fff,
              1981px 1133px #fff, 1307px 375px #fff, 196px 316px #fff, 1241px 1975px #fff,
              1138px 1706px #fff, 1769px 463px #fff, 1768px 1428px #fff, 1730px 590px #fff,
              1780px 523px #fff, 1862px 1526px #fff, 1613px 909px #fff, 1266px 1781px #fff,
              470px 352px #fff, 699px 1682px #fff, 1002px 614px #fff, 1209px 133px #fff,
              1842px 518px #fff, 1422px 1836px #fff, 1720px 1901px #fff, 470px 1788px #fff,
              1355px 1387px #fff, 146px 1162px #fff, 933px 80px #fff, 681px 1063px #fff,
              313px 1341px #fff, 740px 1498px #fff, 168px 1014px #fff, 345px 1355px #fff,
              1498px 1562px #fff, 1626px 1358px #fff, 890px 403px #fff, 663px 562px #fff,
              1481px 168px #fff, 22px 719px #fff, 774px 1041px #fff, 1899px 829px #fff,
              430px 158px #fff, 430px 361px #fff, 1592px 1334px #fff, 224px 323px #fff,
              1639px 1131px #fff, 7px 271px #fff, 1646px 1514px #fff, 1605px 1444px #fff,
              1820px 1665px #fff, 1549px 1641px #fff, 1609px 1377px #fff, 486px 1098px #fff,
              229px 613px #fff, 542px 1694px #fff, 318px 256px #fff, 1861px 918px #fff,
              889px 892px #fff, 442px 1524px #fff, 19px 422px #fff, 1935px 1908px #fff,
              828px 109px #fff, 862px 1248px #fff, 1275px 560px #fff, 906px 63px #fff,
              337px 1605px #fff, 1691px 918px #fff, 1414px 679px #fff, 1726px 749px #fff,
              1540px 1149px #fff, 1337px 1466px #fff, 446px 430px #fff, 676px 1616px #fff,
              840px 326px #fff, 976px 977px #fff, 1840px 642px #fff, 1273px 804px #fff,
              1071px 928px #fff, 1292px 1675px #fff, 29px 1148px #fff, 1585px 135px #fff,
              1007px 563px #fff, 1035px 78px #fff, 1174px 574px #fff, 120px 1304px #fff,
              845px 1292px #fff, 861px 540px #fff, 234px 232px #fff, 1940px 1367px #fff,
              759px 639px #fff, 1775px 1381px #fff, 906px 372px #fff, 1104px 1165px #fff,
              1524px 911px #fff, 1882px 330px #fff, 1389px 700px #fff, 300px 1629px #fff,
              220px 1614px #fff, 563px 140px #fff, 1611px 1586px #fff, 793px 1316px #fff,
              325px 1070px #fff, 1722px 1462px #fff, 1406px 1120px #fff, 1169px 1768px #fff,
              1956px 1053px #fff, 959px 1587px #fff, 585px 1566px #fff, 370px 204px #fff,
              1606px 1416px #fff, 443px 1606px #fff, 1499px 1102px #fff, 1943px 105px #fff,
              1121px 1594px #fff, 1512px 32px #fff, 871px 1425px #fff, 433px 100px #fff,
              294px 1471px #fff, 1688px 1755px #fff, 1666px 591px #fff, 1034px 300px #fff,
              734px 1178px #fff, 1342px 313px #fff, 1616px 1590px #fff, 1763px 1472px #fff,
              632px 1935px #fff, 1708px 872px #fff, 1871px 915px #fff, 1829px 1020px #fff,
              1599px 578px #fff, 42px 585px #fff, 1163px 1382px #fff, 1744px 1272px #fff,
              984px 1426px #fff, 1786px 1584px #fff, 1813px 379px #fff, 1867px 1127px #fff,
              97px 567px #fff, 626px 988px #fff, 1178px 79px #fff, 1703px 211px #fff,
              961px 1785px #fff, 110px 975px #fff, 953px 1941px #fff, 1027px 1790px #fff,
              1665px 107px #fff, 11px 964px #fff, 1718px 1147px #fff, 21px 1728px #fff,
              1358px 1922px #fff, 872px 65px #fff, 1191px 1635px #fff, 762px 681px #fff,
              1519px 1033px #fff, 906px 566px #fff, 1074px 657px #fff, 1093px 415px #fff,
              51px 198px #fff, 1075px 1418px #fff, 1547px 1070px #fff, 225px 920px #fff,
              850px 1974px #fff, 981px 595px #fff, 1425px 131px #fff, 460px 917px #fff,
              56px 495px #fff, 714px 428px #fff, 920px 493px #fff, 470px 1521px #fff,
              532px 821px #fff, 1905px 71px #fff, 883px 1501px #fff, 294px 196px #fff,
              381px 1999px #fff, 332px 793px #fff, 1246px 408px #fff, 233px 149px #fff,
              315px 231px #fff, 1594px 1302px #fff, 696px 1585px #fff, 791px 136px #fff,
              479px 199px #fff, 1627px 1413px #fff, 1824px 924px #fff, 1631px 342px #fff,
              1251px 1151px #fff, 284px 1781px #fff, 497px 1052px #fff, 204px 1161px #fff,
              646px 1499px #fff, 1762px 558px #fff, 854px 1833px #fff, 883px 945px #fff,
              44px 982px #fff, 1101px 834px #fff, 515px 1748px #fff, 1578px 1435px #fff,
              819px 1258px #fff, 776px 670px #fff, 115px 385px #fff, 1478px 434px #fff,
              885px 20px #fff, 192px 1513px #fff, 78px 1129px #fff, 1774px 1105px #fff,
              955px 1149px #fff, 1817px 1929px #fff, 1106px 1832px #fff, 1107px 1997px #fff,
              94px 23px #fff, 243px 982px #fff, 43px 1972px #fff, 1798px 673px #fff,
              1131px 1589px #fff, 841px 14px #fff, 826px 345px #fff, 687px 56px #fff,
              1084px 32px #fff, 1887px 1878px #fff, 153px 526px #fff, 1828px 253px #fff,
              1947px 1105px #fff, 886px 700px #fff, 1307px 1723px #fff, 1274px 651px #fff,
              1530px 837px #fff, 1699px 1637px #fff, 1703px 1331px #fff, 1929px 1557px #fff,
              1763px 737px #fff, 1118px 1680px #fff, 1545px 692px #fff, 1462px 1092px #fff,
              208px 1667px #fff, 1393px 859px #fff, 186px 1794px #fff, 351px 1199px #fff,
              642px 1995px #fff, 1061px 1726px #fff, 1708px 115px #fff, 1233px 1305px #fff,
              637px 1786px #fff, 1730px 603px #fff, 75px 1240px #fff, 1704px 1326px #fff,
              584px 346px #fff, 438px 1554px #fff, 561px 513px #fff, 1382px 225px #fff,
              467px 1674px #fff, 1403px 815px #fff, 1546px 1835px #fff, 127px 1119px #fff,
              276px 591px #fff, 688px 1458px #fff, 765px 646px #fff, 474px 984px #fff,
              171px 361px #fff, 94px 1480px #fff, 1962px 1666px #fff, 909px 1037px #fff,
              1725px 222px #fff, 253px 1355px #fff, 1892px 1901px #fff, 275px 1847px #fff,
              28px 1184px #fff, 1725px 1382px #fff, 882px 647px #fff, 1935px 1046px #fff,
              10px 344px #fff, 292px 1328px #fff, 127px 1352px #fff, 752px 929px #fff,
              1589px 384px #fff, 284px 1829px #fff, 381px 820px #fff, 1229px 1125px #fff,
              777px 429px #fff, 1811px 1499px #fff, 1573px 287px #fff, 295px 756px #fff,
              389px 616px #fff, 781px 41px #fff, 1092px 333px #fff, 794px 1588px #fff,
              386px 1847px #fff, 1802px 710px #fff, 662px 60px #fff, 640px 264px #fff,
              463px 746px #fff, 1859px 799px #fff, 763px 37px #fff, 639px 396px #fff,
              357px 1071px #fff, 1190px 1430px #fff, 1814px 257px #fff, 1382px 235px #fff,
              606px 1304px #fff, 1939px 1470px #fff, 1124px 349px #fff, 307px 1567px #fff,
              310px 1323px #fff, 1145px 922px #fff, 1196px 1922px #fff, 1647px 544px #fff,
              788px 1337px #fff, 257px 632px #fff, 1413px 414px #fff, 590px 620px #fff,
              582px 794px #fff, 1702px 1481px #fff, 1055px 53px #fff, 157px 346px #fff,
              50px 1901px #fff, 1038px 1369px #fff, 796px 1941px #fff, 215px 194px #fff,
              1567px 1538px #fff, 367px 800px #fff, 1044px 489px #fff, 1109px 1712px #fff,
              524px 327px #fff, 525px 1252px #fff, 1475px 1240px #fff, 529px 436px #fff,
              795px 834px #fff, 122px 1371px #fff, 79px 482px #fff, 520px 1249px #fff,
              336px 1878px #fff, 188px 944px #fff, 325px 1259px #fff, 1491px 1942px #fff,
              620px 1054px #fff, 1606px 1153px #fff, 1448px 502px #fff, 53px 1381px #fff,
              107px 1670px #fff, 1380px 618px #fff, 967px 1557px #fff, 1116px 1722px #fff,
              1174px 1044px #fff, 1805px 717px #fff, 663px 394px #fff, 1848px 1007px #fff,
              389px 802px #fff, 49px 392px #fff, 1650px 852px #fff, 1678px 1012px #fff,
              335px 1009px #fff, 1818px 1631px #fff, 1568px 742px #fff, 1162px 1991px #fff,
              52px 1190px #fff, 1401px 928px #fff, 119px 1549px #fff, 537px 1529px #fff,
              2px 1709px #fff, 122px 387px #fff, 543px 2px #fff, 27px 1971px #fff,
              507px 1377px #fff, 1362px 1080px #fff, 1031px 1544px #fff, 1631px 1174px #fff,
              1603px 312px #fff, 1626px 1422px #fff, 1430px 615px #fff, 1958px 1431px #fff,
              1946px 1412px #fff, 1848px 247px #fff, 984px 1808px #fff, 1396px 225px #fff,
              319px 717px #fff, 1252px 875px #fff, 1619px 156px #fff, 951px 1971px #fff,
              386px 355px #fff, 1406px 1151px #fff, 273px 1538px #fff, 844px 1570px #fff,
              947px 151px #fff, 1363px 525px #fff, 209px 307px #fff, 1923px 1718px #fff,
              993px 1741px #fff, 1513px 353px #fff, 1353px 61px #fff, 664px 352px #fff,
              1382px 359px #fff, 1487px 1707px #fff, 657px 1045px #fff, 1107px 490px #fff,
              1834px 1176px #fff, 837px 1438px #fff, 1947px 448px #fff, 1196px 333px #fff,
              151px 555px #fff, 18px 992px #fff, 458px 748px #fff, 1801px 890px #fff,
              1093px 1012px #fff, 315px 1101px #fff, 194px 323px #fff, 754px 292px #fff,
              1737px 7px #fff, 40px 840px #fff, 1170px 805px #fff, 176px 1753px #fff,
              805px 1148px #fff, 1578px 1271px #fff, 367px 1494px #fff, 363px 1111px #fff,
              1955px 243px #fff, 1451px 1093px #fff, 375px 617px #fff, 1223px 720px #fff,
              1178px 13px #fff, 1456px 865px #fff, 1440px 49px #fff, 186px 1569px #fff,
              320px 1853px #fff, 300px 539px #fff, 1559px 509px #fff, 1985px 1108px #fff,
              1588px 828px #fff, 525px 1432px #fff, 831px 363px #fff, 141px 281px #fff,
              1319px 402px #fff, 40px 456px #fff, 1955px 478px #fff, 1758px 818px #fff,
              1924px 688px #fff, 1030px 953px #fff, 1982px 210px #fff, 917px 1401px #fff,
              1051px 1837px #fff, 1045px 463px #fff, 1744px 573px #fff, 529px 1530px #fff,
              542px 469px #fff, 1982px 324px #fff, 1902px 1422px #fff, 1968px 782px #fff,
              1666px 1561px #fff, 955px 304px #fff, 323px 778px #fff, 272px 443px #fff,
              485px 581px #fff, 1353px 1058px #fff, 1257px 131px #fff, 434px 98px #fff,
              1587px 1953px #fff, 1749px 68px #fff, 1984px 839px #fff, 1518px 183px #fff,
              1071px 855px #fff, 1662px 1994px #fff, 1111px 106px #fff, 1954px 838px #fff;
            animation: animStar 50s linear infinite;
          }
          
          #stars:after {
            content: " ";
            position: absolute;
            top: 2000px;
            width: 1px;
            height: 1px;
            background: transparent;
            box-shadow: 
              1361px 936px #FFF, 548px 1839px #FFF, 940px 1039px #FFF, 354px 56px #FFF,
              1989px 175px #FFF, 1055px 472px #FFF, 1789px 1702px #FFF, 122px 547px #FFF,
              1873px 1141px #FFF, 924px 1824px #FFF, 1016px 1544px #FFF, 1712px 159px #FFF,
              1208px 1780px #FFF, 741px 1655px #FFF, 1045px 1498px #FFF, 1407px 1855px #FFF,
              308px 146px #FFF, 1186px 736px #FFF, 676px 1085px #FFF, 1256px 1397px #FFF,
              617px 1836px #FFF, 1734px 1895px #FFF, 282px 1132px #FFF, 1130px 1994px #FFF,
              135px 1065px #FFF, 481px 1185px #FFF, 1840px 1271px #FFF, 1562px 408px #FFF,
              1169px 351px #FFF, 1850px 1394px #FFF, 154px 1703px #FFF, 172px 1097px #FFF,
              1886px 1753px #FFF, 1314px 809px #FFF, 1911px 103px #FFF, 1507px 328px #FFF,
              169px 1246px #FFF, 1537px 955px #FFF, 1919px 1880px #FFF, 1843px 1902px #FFF,
              869px 186px #FFF, 876px 265px #FFF, 774px 1923px #FFF, 1756px 305px #FFF,
              1261px 916px #FFF, 1032px 404px #FFF, 1160px 446px #FFF, 1324px 1189px #FFF,
              1025px 1228px #FFF, 1430px 1893px #FFF, 545px 1713px #FFF, 249px 1576px #FFF,
              1046px 736px #FFF, 1477px 1620px #FFF, 887px 1100px #FFF, 1370px 1667px #FFF,
              1466px 1750px #FFF, 1679px 1104px #FFF, 1645px 1835px #FFF, 1174px 534px #FFF,
              452px 291px #FFF, 718px 868px #FFF, 1575px 1260px #FFF, 1401px 1237px #FFF,
              1282px 1707px #FFF, 1720px 1485px #FFF, 1055px 1352px #FFF, 513px 1310px #FFF,
              153px 1270px #FFF, 904px 1603px #FFF, 1003px 815px #FFF, 246px 1792px #FFF,
              369px 976px #FFF, 137px 531px #FFF, 170px 84px #FFF, 1623px 886px #FFF,
              1629px 1423px #FFF, 788px 1719px #FFF, 1120px 180px #FFF, 877px 245px #FFF,
              1639px 1587px #FFF, 1628px 757px #FFF, 1081px 1681px #FFF, 1826px 1676px #FFF,
              1459px 1834px #FFF, 1292px 158px #FFF, 686px 1964px #FFF, 469px 1954px #FFF;
          }
          
          #stars2 {
            width: 2px;
            height: 2px;
            background: transparent;
            box-shadow: 
              179px 898px #FFF, 914px 1814px #FFF, 1517px 867px #FFF, 1953px 693px #FFF,
              1324px 1488px #FFF, 889px 197px #FFF, 1046px 115px #FFF, 528px 360px #FFF,
              1310px 1171px #FFF, 332px 1726px #FFF, 1113px 1061px #FFF, 360px 715px #FFF,
              1492px 1750px #FFF, 1452px 1959px #FFF, 684px 1026px #FFF, 1254px 1786px #FFF,
              1065px 938px #FFF, 1289px 1562px #FFF, 904px 904px #FFF, 303px 1068px #FFF,
              1051px 1135px #FFF, 305px 1605px #FFF, 595px 1785px #FFF, 574px 478px #FFF,
              1392px 814px #FFF, 587px 1032px #FFF, 155px 1584px #FFF, 697px 1988px #FFF,
              879px 845px #FFF, 752px 637px #FFF, 1627px 949px #FFF, 299px 246px #FFF,
              1922px 1389px #FFF, 1783px 1751px #FFF, 1499px 1789px #FFF, 1471px 221px #FFF,
              1536px 294px #FFF, 1411px 1924px #FFF, 1576px 1063px #FFF, 1761px 495px #FFF,
              1903px 1190px #FFF, 1335px 1040px #FFF, 1897px 1225px #FFF, 479px 1258px #FFF,
              376px 1662px #FFF, 1000px 1015px #FFF, 253px 1168px #FFF, 878px 1002px #FFF,
              303px 1924px #FFF, 638px 814px #FFF, 916px 257px #FFF, 1454px 1259px #FFF,
              448px 456px #FFF, 1349px 1525px #FFF, 932px 1855px #FFF, 1573px 1970px #FFF,
              1663px 1473px #FFF, 1229px 110px #FFF, 609px 272px #FFF, 1637px 602px #FFF,
              806px 890px #FFF, 112px 686px #FFF, 1180px 1241px #FFF, 1092px 1670px #FFF,
              848px 963px #FFF, 1742px 166px #FFF, 1933px 382px #FFF, 610px 1253px #FFF,
              1731px 1110px #FFF, 747px 679px #FFF, 1282px 900px #FFF, 457px 1776px #FFF,
              612px 1383px #FFF, 861px 1480px #FFF, 1219px 870px #FFF, 568px 1860px #FFF,
              972px 1163px #FFF, 1087px 445px #FFF, 1024px 123px #FFF, 780px 468px #FFF,
              514px 1112px #FFF, 382px 507px #FFF, 773px 1557px #FFF, 1043px 1989px #FFF,
              1888px 867px #FFF, 1197px 653px #FFF, 1194px 545px #FFF, 1682px 1964px #FFF,
              1916px 1590px #FFF, 683px 340px #FFF, 956px 1722px #FFF, 314px 587px #FFF;
            animation: animStar 100s linear infinite;
          }
          
          #stars2:after {
            content: " ";
            position: absolute;
            top: 2000px;
            width: 2px;
            height: 2px;
            background: transparent;
            box-shadow: 
              179px 898px #FFF, 914px 1814px #FFF, 1517px 867px #FFF, 1953px 693px #FFF,
              1324px 1488px #FFF, 889px 197px #FFF, 1046px 115px #FFF, 528px 360px #FFF,
              1310px 1171px #FFF, 332px 1726px #FFF, 1113px 1061px #FFF, 360px 715px #FFF,
              1492px 1750px #FFF, 1452px 1959px #FFF, 684px 1026px #FFF, 1254px 1786px #FFF,
              1065px 938px #FFF, 1289px 1562px #FFF, 904px 904px #FFF, 303px 1068px #FFF,
              1051px 1135px #FFF, 305px 1605px #FFF, 595px 1785px #FFF, 574px 478px #FFF,
              1392px 814px #FFF, 587px 1032px #FFF, 155px 1584px #FFF, 697px 1988px #FFF,
              879px 845px #FFF, 752px 637px #FFF, 1627px 949px #FFF, 299px 246px #FFF,
              1922px 1389px #FFF, 1783px 1751px #FFF, 1499px 1789px #FFF, 1471px 221px #FFF,
              1536px 294px #FFF, 1411px 1924px #FFF, 1576px 1063px #FFF, 1761px 495px #FFF,
              1903px 1190px #FFF, 1335px 1040px #FFF, 1897px 1225px #FFF, 479px 1258px #FFF,
              376px 1662px #FFF, 1000px 1015px #FFF, 253px 1168px #FFF, 878px 1002px #FFF,
              303px 1924px #FFF, 638px 814px #FFF, 916px 257px #FFF, 1454px 1259px #FFF,
              448px 456px #FFF, 1349px 1525px #FFF, 932px 1855px #FFF, 1573px 1970px #FFF,
              1663px 1473px #FFF, 1229px 110px #FFF, 609px 272px #FFF, 1637px 602px #FFF,
              806px 890px #FFF, 112px 686px #FFF, 1180px 1241px #FFF, 1092px 1670px #FFF,
              848px 963px #FFF, 1742px 166px #FFF, 1933px 382px #FFF, 610px 1253px #FFF,
              1731px 1110px #FFF, 747px 679px #FFF, 1282px 900px #FFF, 457px 1776px #FFF,
              612px 1383px #FFF, 861px 1480px #FFF, 1219px 870px #FFF, 568px 1860px #FFF,
              972px 1163px #FFF, 1087px 445px #FFF, 1024px 123px #FFF, 780px 468px #FFF,
              514px 1112px #FFF, 382px 507px #FFF, 773px 1557px #FFF, 1043px 1989px #FFF,
              1888px 867px #FFF, 1197px 653px #FFF, 1194px 545px #FFF, 1682px 1964px #FFF,
              1916px 1590px #FFF, 683px 340px #FFF, 956px 1722px #FFF, 314px 587px #FFF;
          }
          
          @keyframes animStar {
            from {
              transform: translateY(0px);
            }
            to {
              transform: translateY(-2000px);
            }
          }
          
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
          
          /* 交互式3D旋转系统 - 支持滑动和悬停 */
          
          .card-3d { 
            position: relative; 
            width: 100%;
            height: 450px;
            transform-style: preserve-3d; 
            transform: perspective(800px); 
            transition: transform 0.1s ease-out; 
            will-change: transform; 
            display: flex;
            align-items: center;
            justify-content: center;
            user-select: none; /* 防止拖动时选中文本 */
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
          
          /* 卡片悬停效果 - 增强空间感 */
          .card-3d-item:hover .glass-panel {
            box-shadow: 
              0 12px 40px rgba(249, 115, 22, 0.4),
              0 0 0 1px rgba(255, 255, 255, 0.1) inset,
              0 4px 8px rgba(0, 0, 0, 0.2) inset !important;
            border-color: rgba(236, 91, 19, 0.7) !important;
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
          
          #stars3 {
            width: 3px;
            height: 3px;
            background: transparent;
            box-shadow: 
              200px 981px #fff, 1731px 521px #fff, 132px 1039px #fff, 1888px 1547px #fff,
              899px 1226px #fff, 1887px 580px #fff, 1548px 1092px #fff, 1626px 689px #fff,
              254px 1072px #fff, 1684px 1211px #fff, 672px 1267px #fff, 939px 668px #fff,
              1969px 645px #fff, 1126px 983px #fff, 457px 568px #fff, 476px 876px #fff,
              829px 1896px #fff, 1364px 1846px #fff, 1507px 1120px #fff, 936px 1948px #fff,
              1833px 832px #fff, 1424px 285px #fff, 1377px 1596px #fff, 432px 153px #fff,
              1348px 1410px #fff, 1529px 954px #fff, 1102px 387px #fff, 264px 297px #fff,
              811px 977px #fff, 1931px 673px #fff, 1734px 978px #fff, 1772px 1567px #fff,
              1197px 1400px #fff, 764px 282px #fff, 1103px 822px #fff, 872px 1803px #fff,
              1057px 1763px #fff, 52px 1299px #fff, 1312px 1236px #fff, 235px 1082px #fff,
              299px 1086px #fff, 1017px 1602px #fff, 1950px 626px #fff, 1306px 132px #fff,
              1358px 1618px #fff, 1873px 1718px #fff, 1447px 940px #fff, 1888px 1195px #fff,
              1704px 1765px #fff, 872px 1357px #fff, 1555px 1120px #fff, 250px 1415px #fff,
              450px 415px #fff, 492px 901px #fff, 170px 1641px #fff, 56px 1129px #fff,
              627px 1514px #fff, 1221px 500px #fff, 324px 1895px #fff, 1397px 1775px #fff,
              1966px 598px #fff, 1550px 763px #fff, 326px 1605px #fff, 261px 969px #fff,
              890px 281px #fff, 736px 544px #fff, 589px 1262px #fff, 1581px 368px #fff,
              1900px 1132px #fff, 1914px 585px #fff, 1864px 1517px #fff, 241px 217px #fff,
              859px 787px #fff, 996px 1729px #fff, 741px 121px #fff, 418px 414px #fff,
              142px 967px #fff, 387px 896px #fff, 703px 562px #fff, 968px 1136px #fff,
              1682px 332px #fff, 1287px 846px #fff, 256px 1427px #fff, 1885px 432px #fff,
              1739px 1458px #fff, 345px 1769px #fff, 1140px 1612px #fff, 192px 1921px #fff,
              920px 471px #fff, 834px 881px #fff, 917px 1803px #fff, 466px 1266px #fff,
              483px 1108px #fff, 689px 986px #fff, 1279px 786px #fff, 458px 910px #fff,
              1250px 870px #fff, 785px 1654px #fff, 1543px 1757px #fff, 287px 1272px #fff;
            animation: animStar 150s linear infinite;
          }
          
          #stars3:after {
            content: " ";
            position: absolute;
            top: 2000px;
            width: 3px;
            height: 3px;
            background: transparent;
            box-shadow: 
              200px 981px #fff, 1731px 521px #fff, 132px 1039px #fff, 1888px 1547px #fff,
              899px 1226px #fff, 1887px 580px #fff, 1548px 1092px #fff, 1626px 689px #fff,
              254px 1072px #fff, 1684px 1211px #fff, 672px 1267px #fff, 939px 668px #fff,
              1969px 645px #fff, 1126px 983px #fff, 457px 568px #fff, 476px 876px #fff,
              829px 1896px #fff, 1364px 1846px #fff, 1507px 1120px #fff, 936px 1948px #fff,
              1833px 832px #fff, 1424px 285px #fff, 1377px 1596px #fff, 432px 153px #fff,
              1348px 1410px #fff, 1529px 954px #fff, 1102px 387px #fff, 264px 297px #fff,
              811px 977px #fff, 1931px 673px #fff, 1734px 978px #fff, 1772px 1567px #fff,
              1197px 1400px #fff, 764px 282px #fff, 1103px 822px #fff, 872px 1803px #fff,
              1057px 1763px #fff, 52px 1299px #fff, 1312px 1236px #fff, 235px 1082px #fff,
              299px 1086px #fff, 1017px 1602px #fff, 1950px 626px #fff, 1306px 132px #fff,
              1358px 1618px #fff, 1873px 1718px #fff, 1447px 940px #fff, 1888px 1195px #fff,
              1704px 1765px #fff, 872px 1357px #fff, 1555px 1120px #fff, 250px 1415px #fff,
              450px 415px #fff, 492px 901px #fff, 170px 1641px #fff, 56px 1129px #fff,
              627px 1514px #fff, 1221px 500px #fff, 324px 1895px #fff, 1397px 1775px #fff,
              1966px 598px #fff, 1550px 763px #fff, 326px 1605px #fff, 261px 969px #fff,
              890px 281px #fff, 736px 544px #fff, 589px 1262px #fff, 1581px 368px #fff,
              1900px 1132px #fff, 1914px 585px #fff, 1864px 1517px #fff, 241px 217px #fff,
              859px 787px #fff, 996px 1729px #fff, 741px 121px #fff, 418px 414px #fff,
              142px 967px #fff, 387px 896px #fff, 703px 562px #fff, 968px 1136px #fff,
              1682px 332px #fff, 1287px 846px #fff, 256px 1427px #fff, 1885px 432px #fff,
              1739px 1458px #fff, 345px 1769px #fff, 1140px 1612px #fff, 192px 1921px #fff,
              920px 471px #fff, 834px 881px #fff, 917px 1803px #fff, 466px 1266px #fff,
              483px 1108px #fff, 689px 986px #fff, 1279px 786px #fff, 458px 910px #fff,
              1250px 870px #fff, 785px 1654px #fff, 1543px 1757px #fff, 287px 1272px #fff;
          }
        `}</style>
      </main>
    </div>
  );
};

export default MyCompany;