import React, { useState, useEffect, useRef } from 'react';

const MyCompany: React.FC = () => {
  // 状态管理
  const [rotationAngle, setRotationAngle] = useState(0); // 当前旋转角度
  const [isDragging, setIsDragging] = useState(false); // 是否正在拖动
  const [lastMouseX, setLastMouseX] = useState(0); // 上次鼠标X位置
  const [autoRotate, setAutoRotate] = useState(true); // 是否自动旋转
  const [hoveredCardIndex, setHoveredCardIndex] = useState<number | null>(null); // 悬停卡片索引
  const [clickedCardIndex, setClickedCardIndex] = useState<number | null>(null); // 点击选中卡片索引
  const [rotationEffect, setRotationEffect] = useState<'standard' | 'deep' | 'wide' | 'tilted'>('standard'); // 旋转效果方案
  const [showRoleMarket, setShowRoleMarket] = useState(false); // 是否显示角色市场
  const containerRef = useRef<HTMLDivElement>(null);

  // 团队成员数据 - 基于HTML中的7张卡片
  const teamMembers = [
    {
      id: 1,
      name: "数据科学家",
      role: "深度数据挖掘与预测",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCmIwRjOZD1o-w-rJC-NyA7ooxpJsykUqpgkUgjb0MXetnqEAOkJIV1hN80hMVg-z3HAJU1bCeInMGN6CCIpyDqc4LJuJMNX6ExMxaXE7leYQ3DaFJm23iJI6DOVLaUolbWn28fa2kJAz4twZcJjekfxsAVPRzDZSwVbMpagsRQrE2mqoyqnl6YNnsp2gCipC4xXEQGZEaLGTPKS191SYhzWm6sKbcv6m_O0MsybiDb3coc_g3PMaWl32BqxAAzG696AZgix1sUUt_t"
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
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAhH1pajx6a0L-sXEFujC6rXrtBoxP4KGgny4ZBgXACmWXcGaesNfrcol_qWQF5yI7oWd5a2gdPavPiaOT1EBVacJG_CQ_FVXv0sd1fl9knsz5ZY_VA_dYrUpzen5FHqXhPamE7CwlOQJ1PDYtT_Pwq0XqilUrbVzBLmtACTr93r_aPnqhR4rmNvIqHuZLjT3z4ddbOrZ5NKCNPCoX9-wVxJjzFP4qxh8CnmQfIgQP3lmRvXNgTYx1CJPVetw9BVsPo43Nw-afnRutA"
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
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDO4SqQ7jBbOgvdMz1NEF0e0EaD1YQOalgmxHiAZEkjG-8nX3fxHnp6FyR89Ha64As8mvo-A_WxWjJJTZZiZI3gwXU4XcQiUTsFE1emHPtdT--IIku4RPTIYfrVcvR8mm5C3Iksrtg4WlOaFZR4C9laA1Yiiaz04flZjZfTh1xgQtx-AdOVU2_-RwHykNJCfjjcgC37ARNwjFT6h1uuuoGmYbGr5mPgcywgRtcl8Sn0QsHs-lzErlvwhhU82Jyzrb5Kp11_OP8q4ZxY"
    }
  ];

  // 统一的小组件数据
  const cardActions = [
    { icon: 'chat_bubble', label: 'Chat' },
    { icon: 'settings', label: 'Config' },
    { icon: 'calendar_month', label: 'Schedule' }
  ];

  // 角色市场数据 - 高质量职业照片，每行4个
  const roleMarketRoles = [
    {
      id: 1,
      name: "全栈开发工程师",
      category: "工程",
      description: "负责前后端开发，数据库设计，系统架构优化",
      rating: 4.8,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAmQAyo5vd0B846z4bzqYqroVRfsMXAhtFvoAfA7H4ar4UaoLIxDE8D7Tq1KF3DZUyJfIEGebhUdCvWZvAkADS_0bARYhzDD-tQkkFnfrIsbR2al98Yt1VwqLcE1ouaTNIz9Gmrr2TN7FQLwOGzMLzr24LinRIqtd2qdyzwcKNZ2fmmX99aBgOzNHCswFplUY6HvaG4ZEkxZmAxYznrU53zLbD3RkMJ0e_1GRVxeRFZO8IsEJMoo3sgBYJ7_LXyltF2kHtwbS_QxjiX"
    },
    {
      id: 2,
      name: "后端架构师",
      category: "工程",
      description: "API设计、数据库架构、云基础设施、微服务",
      rating: 4.9,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAhH1pajx6a0L-sXEFujC6rXrtBoxP4KGgny4ZBgXACmWXcGaesNfrcol_qWQF5yI7oWd5a2gdPavPiaOT1EBVacJG_CQ_FVXv0sd1fl9knsz5ZY_VA_dYrUpzen5FHqXhPamE7CwlOQJ1PDYtT_Pwq0XqilUrbVzBLmtACTr93r_aPnqhR4rmNvIqHuZLjT3z4ddbOrZ5NKCNPCoX9-wVxJjzFP4qxh8CnmQfIgQP3lmRvXNgTYx1CJPVetw9BVsPo43Nw-afnRutA"
    },
    {
      id: 3,
      name: "AI工程师",
      category: "工程",
      description: "机器学习模型、AI集成、数据管道、AI应用开发",
      rating: 4.7,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCmIwRjOZD1o-w-rJC-NyA7ooxpJsykUqpgkUgjb0MXetnqEAOkJIV1hN80hMVg-z3HAJU1bCeInMGN6CCIpyDqc4LJuJMNX6ExMxaXE7leYQ3DaFJm23iJI6DOVLaUolbWn28fa2kJAz4twZcJjekfxsAVPRzDZSwVbMpagsRQrE2mqoyqnl6YNnsp2gCipC4xXEQGZEaLGTPKS191SYhzWm6sKbcv6m_O0MsybiDb3coc_g3PMaWl32BqxAAzG696AZgix1sUUt_t"
    },
    {
      id: 4,
      name: "UI/UX设计师",
      category: "设计",
      description: "用户界面设计，用户体验研究，原型制作",
      rating: 4.7,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDqT5QD4M0-DajHOxMoO3T-gqR499gHrz_v8Wno9PCkWEf_OaxXwKpwKqFeEknXq2KLTYg3HNMA9PLqRr0eTi_cIX-jbrC0FdChq3g7Jd6yFltwIUFcO_jyl5IEn4XAexETyuxI6z8WAM_XSw89xT8UkYkLs8Ue4_g239Z-DH-x8gYUca_dtBSFuuviQiLEJ9MyPG1mX0QUrEeh9KQje6yzAR7NNtmDrzwL0_MUqna_pEz2sedH7MddZLkP3fhJPFeYyrYlNcVxjht1"
    },
    {
      id: 5,
      name: "数字营销专家",
      category: "营销",
      description: "社交媒体营销，SEO优化，内容策略制定",
      rating: 4.9,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDCJKYsUwSHJ9Us5N5KPxem0i7GCL9JQf6DUeTERPa6N5osyNikCiU4JpdqOu8qjOsacIXgTIOEZT8KVb5nzZLvXIyw21L6HnmUo9asJKuyTzqOxGXTBVAeA2QxrlANYOiASLCHJWproa6Fr9m1qrJ6I22I3um48Stw9r9F-inc25zdTNk47HESJxF4tHq5jaMJII4MzWhs_XI7xF1s3x-F506hg7_XNPcqUEiVcHaYhuekTp3w2CBN1dt8FCirMge-bOGgfa0mcg7X"
    },
    {
      id: 6,
      name: "产品经理",
      category: "产品",
      description: "产品路线图、需求分析、用户故事、优先级排序",
      rating: 4.8,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCobM3P-9VVvl4DL3Dfsko5hY5xqnxJzrgqast2-7ZIlqC7gV4ZbXy896P4nkVvmGjSmaj2RZjv4tMUxJSf9u75BRmaDA8ekbpSc9eSxmylSwg7wWD3v4LLzfQ598qgTM3WxjXOF1kNgtaWJ3gkTYWsT9PVqcwyQ0piakB-7Qm32GDzRI9OCbE2E_azvwny6Bq2_-iWyqMicGlypmihT-8ue3J_L3vqqnV-zDV3cobnS3p6sCPVwsaRB60xhvUe9QmX0-hBRd5F__xt"
    },
    {
      id: 7,
      name: "安全工程师",
      category: "专业",
      description: "系统安全审计，漏洞检测，加密技术",
      rating: 4.9,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuALC_hMmLh6UbZsj4xkCEwkFcPHSkHonxSpxSru2dicK-Zq71FNOQ8dClNDa6Ai526DKvVoLmGi2FHviADQ64UQxZsNnpDqKf1rpb_8DhSzEIA0QjuBHUNhs4_SlEJ6LLpNAz451QmIPbPCGxMZTVMfrsaSj_KIxIl2ORhU77hhLJZZ147Ozityqqwqvv1X6_GSBq7cY3PzauJ2uPswCASitJVqpqJRE83PB5LQR0FkSHTrzJyFq1dmt7dK9T64Z5zrYETea9JpCmd-"
    },
    {
      id: 8,
      name: "数据分析师",
      category: "数据",
      description: "数据挖掘，统计分析，商业智能报告",
      rating: 4.8,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDO4SqQ7jBbOgvdMz1NEF0e0EaD1YQOalgmxHiAZEkjG-8nX3fxHnp6FyR89Ha64As8mvo-A_WxWjJJTZZiZI3gwXU4XcQiUTsFE1emHPtdT--IIku4RPTIYfrVcvR8mm5C3Iksrtg4WlOaFZR4C9laA1Yiiaz04flZjZfTh1xgQtx-AdOVU2_-RwHykNJCfjjcgC37ARNwjFT6h1uuuoGmYbGr5mPgcywgRtcl8Sn0QsHs-lzErlvwhhU82Jyzrb5Kp11_OP8q4ZxY"
    },
    {
      id: 9,
      name: "销售专家",
      category: "销售",
      description: "销售策略、客户关系、谈判技巧、成交闭环",
      rating: 4.9,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAmQAyo5vd0B846z4bzqYqroVRfsMXAhtFvoAfA7H4ar4UaoLIxDE8D7Tq1KF3DZUyJfIEGebhUdCvWZvAkADS_0bARYhzDD-tQkkFnfrIsbR2al98Yt1VwqLcE1ouaTNIz9Gmrr2TN7FQLwOGzMLzr24LinRIqtd2qdyzwcKNZ2fmmX99aBgOzNHCswFplUY6HvaG4ZEkxZmAxYznrU53zLbD3RkMJ0e_1GRVxeRFZO8IsEJMoo3sgBYJ7_LXyltF2kHtwbS_QxjiX"
    },
    {
      id: 10,
      name: "客户支持专家",
      category: "支持",
      description: "客户服务，问题解决，满意度提升",
      rating: 4.5,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAhH1pajx6a0L-sXEFujC6rXrtBoxP4KGgny4ZBgXACmWXcGaesNfrcol_qWQF5yI7oWd5a2gdPavPiaOT1EBVacJG_CQ_FVXv0sd1fl9knsz5ZY_VA_dYrUpzen5FHqXhPamE7CwlOQJ1PDYtT_Pwq0XqilUrbVzBLmtACTr93r_aPnqhR4rmNvIqHuZLjT3z4ddbOrZ5NKCNPCoX9-wVxJjzFP4qxh8CnmQfIgQP3lmRvXNgTYx1CJPVetw9BVsPo43Nw-afnRutA"
    },
    {
      id: 11,
      name: "项目管理师",
      category: "项目管理",
      description: "项目规划、资源分配、风险管理、进度跟踪",
      rating: 4.7,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCmIwRjOZD1o-w-rJC-NyA7ooxpJsykUqpgkUgjb0MXetnqEAOkJIV1hN80hMVg-z3HAJU1bCeInMGN6CCIpyDqc4LJuJMNX6ExMxaXE7leYQ3DaFJm23iJI6DOVLaUolbWn28fa2kJAz4twZcJjekfxsAVPRzDZSWVbMpagsRQrE2mqoyqnl6YNnsp2gCipC4xXEQGZEaLGTPKS191SYhzWm6sKbcv6m_O0MsybiDb3coc_g3PMaWl32BqxAAzG696AZgix1sUUt_t"
    },
    {
      id: 12,
      name: "质量保证工程师",
      category: "测试",
      description: "测试策略、自动化测试、缺陷管理、质量门禁",
      rating: 4.8,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDCJKYsUwSHJ9Us5N5KPxem0i7GCL9JQf6DUeTERPa6N5osyNikCiU4JpdqOu8qjOsacIXgTIOEZT8KVb5nzZLvXIyw21L6HnmUo9asJKuyTzqOxGXTBVAeA2QxrlANYOiASLCHJWproa6Fr9m1qrJ6I22I3um48Stw9r9F-inc25zdTNk47HESJxF4tHq5jaMJII4MzWhs_XI7xF1s3x-F506hg7_XNPcqUEiVcHaYhuekTp3w2CBN1dt8FCirMge-bOGgfa0mcg7X"
    }
  ];

  // 角色市场状态
  const [roleSearchQuery, setRoleSearchQuery] = useState('');
  const [selectedRoleCategory, setSelectedRoleCategory] = useState('全部');
  const [bookmarkedRoles, setBookmarkedRoles] = useState<number[]>([]);

  // 角色市场分类
  const roleCategories = ['全部', '工程', '设计', '营销', '产品', '项目管理', '销售', '数据', '专业', '支持', '测试'];

  // 过滤角色
  const filteredRoles = roleMarketRoles.filter(role => {
    const matchesSearch = role.name.toLowerCase().includes(roleSearchQuery.toLowerCase()) ||
                         role.description.toLowerCase().includes(roleSearchQuery.toLowerCase());
    
    const matchesCategory = selectedRoleCategory === '全部' || role.category === selectedRoleCategory;
    
    return matchesSearch && matchesCategory;
  });

  // 切换收藏状态
  const toggleBookmark = (id: number) => {
    if (bookmarkedRoles.includes(id)) {
      setBookmarkedRoles(bookmarkedRoles.filter(roleId => roleId !== id));
    } else {
      setBookmarkedRoles([...bookmarkedRoles, id]);
    }
  };

  // 自动旋转效果
  useEffect(() => {
    if (!autoRotate) return;
    
    const interval = setInterval(() => {
      setRotationAngle(prev => prev - 0.6); // 30秒一圈的慢速自动旋转
    }, 50);
    
    return () => clearInterval(interval);
  }, [autoRotate]);

  // 监听hash变化，显示角色市场
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.substring(1);
      setShowRoleMarket(hash === 'agents');
    };
    
    // 初始检查
    handleHashChange();
    
    // 监听hash变化
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // 处理鼠标按下开始拖动
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setLastMouseX(e.clientX);
    setAutoRotate(false); // 拖动时暂停自动旋转
    // 拖动时清除悬停和点击状态
    setHoveredCardIndex(null);
    setClickedCardIndex(null);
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

  // 处理卡片悬停
  const handleCardHover = (index: number) => {
    if (isDragging) return; // 拖动时不触发悬停居中
    setHoveredCardIndex(index);
    
    // 只有当没有点击选中卡片时，悬停才触发旋转
    if (clickedCardIndex === null) {
      setAutoRotate(false); // 悬停时暂停自动旋转
      // 计算需要旋转的角度使该卡片转到正面（0度）
      const targetAngle = (360 / 7) * index;
      setRotationAngle(-targetAngle);
    }
  };

  // 处理卡片点击
  const handleCardClick = (index: number) => {
    setClickedCardIndex(index);
    setAutoRotate(false); // 点击时暂停自动旋转
    
    // 计算需要旋转的角度使该卡片转到正面（0度）
    const targetAngle = (360 / 7) * index;
    setRotationAngle(-targetAngle);
    
    // 清除悬停状态
    setHoveredCardIndex(null);
  };

  // 处理鼠标离开卡片区域
  const handleCardMouseLeave = () => {
    setHoveredCardIndex(null);
    // 如果没有点击选中卡片且没有拖动，恢复自动旋转
    if (clickedCardIndex === null && !isDragging) {
      setAutoRotate(true);
    }
  };

  // 不同旋转效果方案的计算函数
  const getCardTransformStandard = (index: number) => {
    const anglePerCard = 360 / 7;
    const baseAngle = anglePerCard * index + rotationAngle;
    const radius = 250;
    const rad = (baseAngle * Math.PI) / 180;
    const x = Math.sin(rad) * radius;
    const z = Math.cos(rad) * radius;
    const rotateY = -baseAngle;
    const depthFactor = (z + radius) / (2 * radius);
    const opacity = 0.1 + depthFactor * 0.9;
    const scale = 0.7 + depthFactor * 0.3;
    
    return {
      transform: `translateX(${x}px) translateZ(${z}px) rotateY(${rotateY}deg) scale(${scale})`,
      opacity: opacity,
      zIndex: Math.round(z)
    };
  };

  const getCardTransformDeep = (index: number) => {
    const anglePerCard = 360 / 7;
    const baseAngle = anglePerCard * index + rotationAngle;
    const radius = 350; // 更大的半径，更深的空间感
    const rad = (baseAngle * Math.PI) / 180;
    const x = Math.sin(rad) * radius;
    const z = Math.cos(rad) * radius;
    const rotateY = -baseAngle;
    const depthFactor = (z + radius) / (2 * radius);
    const opacity = 0.05 + depthFactor * 0.95; // 更强的深度对比
    const scale = 0.5 + depthFactor * 0.5; // 更大的缩放范围
    
    return {
      transform: `translateX(${x}px) translateZ(${z}px) rotateY(${rotateY}deg) scale(${scale})`,
      opacity: opacity,
      zIndex: Math.round(z)
    };
  };

  const getCardTransformWide = (index: number) => {
    const anglePerCard = 360 / 7;
    const baseAngle = anglePerCard * index + rotationAngle;
    const radius = 180; // 更小的半径，更紧凑
    const rad = (baseAngle * Math.PI) / 180;
    const x = Math.sin(rad) * radius * 1.5; // 水平方向更宽
    const z = Math.cos(rad) * radius;
    const rotateY = -baseAngle;
    const depthFactor = (z + radius) / (2 * radius);
    const opacity = 0.2 + depthFactor * 0.8; // 整体更亮
    const scale = 0.8 + depthFactor * 0.2; // 缩放差异更小
    
    return {
      transform: `translateX(${x}px) translateZ(${z}px) rotateY(${rotateY}deg) scale(${scale})`,
      opacity: opacity,
      zIndex: Math.round(z)
    };
  };

  const getCardTransformTilted = (index: number) => {
    const anglePerCard = 360 / 7;
    const baseAngle = anglePerCard * index + rotationAngle;
    const radius = 250;
    const rad = (baseAngle * Math.PI) / 180;
    const x = Math.sin(rad) * radius;
    const z = Math.cos(rad) * radius;
    const rotateY = -baseAngle;
    const rotateX = 15; // 增加X轴旋转，有倾斜感
    const depthFactor = (z + radius) / (2 * radius);
    const opacity = 0.1 + depthFactor * 0.9;
    const scale = 0.7 + depthFactor * 0.3;
    
    return {
      transform: `translateX(${x}px) translateZ(${z}px) rotateY(${rotateY}deg) rotateX(${rotateX}deg) scale(${scale})`,
      opacity: opacity,
      zIndex: Math.round(z)
    };
  };

  // 根据当前选择的旋转效果调用对应的计算函数
  const getCardTransform = (index: number) => {
    switch (rotationEffect) {
      case 'deep':
        return getCardTransformDeep(index);
      case 'wide':
        return getCardTransformWide(index);
      case 'tilted':
        return getCardTransformTilted(index);
      case 'standard':
      default:
        return getCardTransformStandard(index);
    }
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
          <a className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${!showRoleMarket ? 'bg-primary/20 border border-primary/30 text-white' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`} href="#my-company">
            <span className={`material-symbols-outlined ${!showRoleMarket ? 'text-primary' : 'group-hover:text-primary'}`}>business_center</span>
            <span className="text-sm font-medium">我的公司</span>
          </a>
          <a className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${showRoleMarket ? 'bg-primary/20 border border-primary/30 text-white' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`} href="#agents">
            <span className={`material-symbols-outlined ${showRoleMarket ? 'text-primary' : 'group-hover:text-blue-400'}`}>group</span>
            <span className="text-sm font-medium">角色市场</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-white/5 hover:text-white transition-all group" href="#knowledge-market">
            <span className="material-symbols-outlined group-hover:text-emerald-400">psychology</span>
            <span className="text-sm font-medium">技能市场</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-white/5 hover:text-white transition-all group" href="#workflows">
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
          <div className="flex flex-col gap-1">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest">
              {showRoleMarket ? '角色市场 / 选择并雇佣您的ai团队' : '我的公司 / 团队概览'}
            </span>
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
          {/* 3D Carousel Section - 仅当不显示角色市场时 */}
          {!showRoleMarket ? (
            <section className="flex-1 flex flex-col items-center justify-center relative min-h-[700px]">
            {/* Page Title */}
            <div className="absolute top-0 left-0">
              <h2 className="text-4xl font-black text-white mb-2">我的 AI 团队</h2>
              <p className="text-slate-400">管理您的 3D 虚拟业务协作部门</p>
              
              {/* 旋转效果选择器 */}
              <div className="flex flex-wrap gap-2 mt-4">
                <span className="text-sm text-slate-500 mr-2">旋转效果:</span>
                {[
                  { id: 'standard', label: '标准', color: 'bg-blue-500' },
                  { id: 'deep', label: '深邃', color: 'bg-purple-500' },
                  { id: 'wide', label: '宽广', color: 'bg-green-500' },
                  { id: 'tilted', label: '倾斜', color: 'bg-orange-500' }
                ].map((effect) => (
                  <button
                    key={effect.id}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                      rotationEffect === effect.id
                        ? `${effect.color} text-white`
                        : 'bg-white/10 text-slate-400 hover:bg-white/20'
                    }`}
                    onClick={() => setRotationEffect(effect.id as any)}
                  >
                    {effect.label}
                  </button>
                ))}
              </div>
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
                const isHovered = hoveredCardIndex === index;
                const isClicked = clickedCardIndex === index;
                const isActive = isHovered || isClicked || isCenter;
                
                // 根据Z深度动态计算视觉属性
                // depthFactor: 0（最后面）到 1（最前面）
                const depthFactor = transformStyle.opacity; // 透明度已经反映了深度
                const normalizedDepth = (depthFactor - 0.1) / 0.9; // 标准化到0-1
                
                // 灰度值：后面的卡片更灰（0=正常，1=完全灰度）
                const grayscaleValue = Math.max(0, 0.7 - normalizedDepth * 0.7); // 后面卡片0.7灰度，前面0
                // 发光强度：活动卡片更强
                const glowIntensity = isActive ? 1.0 : normalizedDepth * 0.5;
                // 缩放比例：活动卡片更大
                const activeScale = isActive ? 1.15 : 1.0;
                // 边框亮度
                const borderBrightness = isActive ? 0.7 : normalizedDepth * 0.3;
                
                return (
                  <div 
                    key={member.id}
                    className={`carousel-card absolute w-64 h-96 glass-panel rounded-2xl p-6 flex flex-col items-center ${
                      isActive ? '!border-primary/50 border-2' : ''
                    }`}
                    style={{
                      transform: `${transformStyle.transform} scale(${activeScale})`,
                      opacity: transformStyle.opacity,
                      zIndex: transformStyle.zIndex + (isActive ? 100 : 0), // 活动卡片置顶
                      transition: isDragging ? 'none' : 'transform 0.4s ease-out, opacity 0.4s ease-out, filter 0.4s ease-out',
                      filter: `grayscale(${grayscaleValue})`,
                      boxShadow: isActive 
                        ? `0 0 60px rgba(236, 91, 19, ${glowIntensity * 0.8}), 0 0 30px rgba(236, 91, 19, ${glowIntensity * 0.5})`
                        : `0 0 20px rgba(236, 91, 19, ${glowIntensity * 0.3})`,
                      borderColor: `rgba(236, 91, 19, ${borderBrightness})`,
                      cursor: isDragging ? 'grabbing' : 'pointer'
                    }}
                    onMouseEnter={() => handleCardHover(index)}
                    onMouseLeave={handleCardMouseLeave}
                    onClick={() => handleCardClick(index)}
                  >
                    <div className={`w-full aspect-square ${isActive ? 'bg-primary/30' : 'bg-primary/10'} rounded-xl mb-4 overflow-hidden relative`}>
                      {isActive && (
                        <div className="absolute inset-0 bg-gradient-to-t from-primary/50 to-transparent"></div>
                      )}
                      <img 
                        className="w-full h-full object-cover"
                        src={member.image}
                        alt={member.name}
                        style={{ 
                          filter: `grayscale(${grayscaleValue * 0.7})` // 图片灰度略低于卡片
                        }}
                      />
                    </div>
                    <h3 className={`${isActive ? 'text-2xl font-black text-white' : 'text-lg font-bold text-white'} mb-1`}>
                      {member.name}
                    </h3>
                    <p className={`${isActive ? 'text-primary text-sm font-medium' : 'text-slate-400 text-xs text-center'} mb-${isActive ? '8' : '6'}`}>
                      {member.role}
                    </p>
                    
                    {/* 统一的小组件 - 所有卡片都有 */}
                    <div className={`flex gap-8 mt-auto py-2 ${isActive ? 'opacity-100' : 'opacity-40'}`}>
                      {cardActions.map((action, actionIndex) => (
                        <button 
                          key={actionIndex}
                          className="text-white hover:text-primary transition-colors flex flex-col items-center gap-1"
                          onClick={(e) => {
                            e.stopPropagation(); // 防止触发卡片点击
                            console.log(`Action: ${action.label} for ${member.name}`);
                          }}
                        >
                          <span className="material-symbols-outlined text-2xl">{action.icon}</span>
                          <span className="text-[10px] font-bold uppercase">{action.label}</span>
                        </button>
                      ))}
                    </div>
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
                {teamMembers.map((_, index) => {
                  // 确定活动卡片：悬停 > 点击 > 中心
                  const isActive = hoveredCardIndex === index || clickedCardIndex === index || centerCardIndex === index;
                  const isPrimaryActive = hoveredCardIndex === index || clickedCardIndex === index; // 悬停或点击的卡片
                  
                  return (
                    <button
                      key={index}
                      className={`rounded-full transition-all focus:outline-none ${
                        isPrimaryActive
                          ? 'w-8 h-2 bg-primary' // 悬停/点击的卡片
                          : isActive
                          ? 'w-4 h-2 bg-primary/70' // 中心卡片
                          : 'w-2 h-2 bg-primary/30 hover:bg-primary/50' // 非活动卡片
                      }`}
                      onClick={() => {
                        const targetAngle = (360 / 7) * index;
                        setRotationAngle(-targetAngle);
                        setClickedCardIndex(index);
                        setHoveredCardIndex(null);
                        setAutoRotate(false);
                      }}
                      aria-label={`跳转到第 ${index + 1} 张卡片`}
                    ></button>
                  );
                })}
              </div>
              
              <button 
                className="size-12 rounded-full border border-primary/40 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all"
                onClick={() => setRotationAngle(prev => prev - 51.43)} // 51.43 = 360/7
              >
                <span className="material-symbols-outlined">chevron_right</span>
              </button>
            </div>
          </section>
        ) : (
          // 角色市场网格 - 每行4个卡片
          <section className="flex-1 flex flex-col relative">
            {/* 角色市场标题和搜索 */}
            <div className="mb-8">
              <h2 className="text-4xl font-black text-white mb-6">角色市场</h2>
              
              {/* 搜索栏 */}
              <div className="flex items-center gap-4 mb-6">
                <div className="relative flex-1 max-w-md">
                  <div className="absolute left-3 top-0 bottom-0 flex items-center justify-center">
                    <span className="material-symbols-outlined text-slate-400">search</span>
                  </div>
                  <input
                    className="w-full bg-white/5 border border-primary/20 text-white text-sm rounded-xl pl-10 pr-4 py-3 focus:ring-2 focus:ring-primary/50 focus:border-primary focus:outline-none"
                    placeholder="搜索角色名称或描述..."
                    type="text"
                    value={roleSearchQuery}
                    onChange={(e) => setRoleSearchQuery(e.target.value)}
                  />
                </div>
                <div className="flex gap-2">
                  <button className="px-4 py-2 bg-primary/20 text-primary text-sm font-medium rounded-xl hover:bg-primary/30 transition-colors">
                    推荐AI专家
                  </button>
                  <button className="px-4 py-2 bg-white/5 text-slate-300 text-sm font-medium rounded-xl hover:bg-white/10 transition-colors">
                    最热门
                  </button>
                  <button className="px-4 py-2 bg-white/5 text-slate-300 text-sm font-medium rounded-xl hover:bg-white/10 transition-colors">
                    最新发布
                  </button>
                </div>
              </div>
              
              {/* 分类筛选 */}
              <div className="flex gap-2 overflow-x-auto pb-2 mb-6">
                {roleCategories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedRoleCategory(category)}
                    className={`px-4 py-1.5 rounded-full whitespace-nowrap text-xs font-medium transition-colors ${
                      selectedRoleCategory === category
                        ? 'bg-primary text-white'
                        : 'bg-primary/10 text-slate-300 hover:bg-primary/20'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
            
            {/* 角色卡片网格 - 自适应布局：窗口缩短3个，正常4个，拉长5个 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {filteredRoles.map((role) => (
                <div 
                  key={role.id}
                  className="glass-panel rounded-2xl p-3 flex flex-col h-64 transition-all hover:scale-[1.02] group"
                >
                  <div className="flex justify-between items-start mb-3">
                    <span className="px-2 py-0.5 rounded bg-primary/20 text-primary text-[9px] font-bold uppercase tracking-wider">
                      {role.category}
                    </span>
                    <button 
                      onClick={() => toggleBookmark(role.id)}
                      className="material-symbols-outlined text-slate-500 hover:text-primary cursor-pointer transition-colors text-sm"
                    >
                      {bookmarkedRoles.includes(role.id) ? 'bookmark' : 'bookmark_border'}
                    </button>
                  </div>

                  <div className="flex flex-col items-center mb-3">
                    <div className="size-16 rounded-full bg-slate-800 border-2 border-primary/30 p-0.5 mb-2 group-hover:scale-105 transition-transform">
                      <div 
                        className="w-full h-full rounded-full bg-center bg-cover"
                        style={{ backgroundImage: `url('${role.image}')` }}
                      ></div>
                    </div>
                    <h4 className="text-sm font-bold text-slate-100 text-center">{role.name}</h4>
                    <p className="text-xs text-slate-400 mt-0.5 text-center line-clamp-2">
                      {role.description}
                    </p>
                  </div>

                  <div className="mt-auto pt-3 flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <span className="material-symbols-outlined text-yellow-500 text-xs">star</span>
                      <span className="text-xs font-bold text-slate-200">{role.rating}</span>
                    </div>
                    <button 
                      onClick={() => alert(`成功雇佣${role.name}！`)}
                      className="bg-primary hover:bg-primary/90 text-white text-xs font-bold py-1.5 px-4 rounded-lg transition-all shadow-md shadow-primary/20"
                    >
                      雇佣
                    </button>
                  </div>
                </div>
              ))}
            </div>
            
            {/* 如果没有角色 */}
            {filteredRoles.length === 0 && (
              <div className="text-center py-12">
                <span className="material-symbols-outlined text-4xl text-slate-500 mb-4">search_off</span>
                <p className="text-slate-400">没有找到匹配的角色</p>
                <button 
                  onClick={() => {
                    setRoleSearchQuery('');
                    setSelectedRoleCategory('全部');
                  }}
                  className="mt-4 text-primary hover:text-primary/80 text-sm"
                >
                  清空筛选条件
                </button>
              </div>
            )}
          </section>
        )}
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