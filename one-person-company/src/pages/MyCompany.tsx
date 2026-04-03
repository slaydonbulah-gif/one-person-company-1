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
  const [activePanel, setActivePanel] = useState<'company' | 'agents' | 'chat' | 'knowledge-base' | 'control-panel' | 'node-management' | 'data-analysis' | 'automation-workflow' | 'skills-market' | 'workflows-market' | 'knowledge-marketplace' | 'local-knowledge' | 'chat-interface'>('company'); // 当前激活的面板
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
      name: '全栈开发工程师',
      category: '工程',
      description: '负责前后端开发，数据库设计，系统架构优化',
      rating: 4.8,
      image: 'https://api.dicebear.com/7.x/bottts/svg?seed=role_0_bottts_1773654893317&backgroundColor=65c9ff&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 2,
      name: '后端架构师',
      category: '工程',
      description: 'API设计、数据库架构、云基础设施、微服务',
      rating: 4.9,
      image: 'https://api.dicebear.com/7.x/lorelei/svg?seed=role_1_lorelei_1773654893317&backgroundColor=3b82f6&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 3,
      name: 'AI数据修复工程师',
      category: '工程',
      description: '自愈数据管道、语义聚类、零数据丢失修复',
      rating: 4.8,
      image: 'https://api.dicebear.com/7.x/croodles/svg?seed=role_2_croodles_1773654893317&backgroundColor=10b981&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 4,
      name: 'AI工程师',
      category: '工程',
      description: '机器学习模型、AI集成、数据管道、AI应用开发',
      rating: 4.7,
      image: 'https://api.dicebear.com/7.x/micah/svg?seed=role_3_micah_1773654893317&backgroundColor=8b5cf6&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 5,
      name: '自主优化架构师',
      category: '工程',
      description: 'LLM路由、成本优化、影子测试、API智能选择',
      rating: 4.9,
      image: 'https://api.dicebear.com/7.x/identicon/svg?seed=role_4_identicon_1773654893317&backgroundColor=ec4899&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 6,
      name: '代码审查员',
      category: '工程',
      description: '建设性代码审查、安全评估、可维护性指导',
      rating: 4.8,
      image: 'https://api.dicebear.com/7.x/bottts/svg?seed=role_5_bottts_1773654893317&backgroundColor=f59e0b&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 7,
      name: '数据工程师',
      category: '工程',
      description: '数据管道、湖屋架构、ETL/ELT、可靠数据基础设施',
      rating: 4.7,
      image: 'https://api.dicebear.com/7.x/lorelei/svg?seed=role_6_lorelei_1773654893317&backgroundColor=84cc16&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 8,
      name: '数据库优化师',
      category: '工程',
      description: '架构设计、查询优化、索引策略、PostgreSQL/MySQL调优',
      rating: 4.9,
      image: 'https://api.dicebear.com/7.x/croodles/svg?seed=role_7_croodles_1773654893317&backgroundColor=06b6d4&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 9,
      name: 'DevOps自动化专家',
      category: '工程',
      description: 'CI/CD、基础设施自动化、云运维、监控',
      rating: 4.8,
      image: 'https://api.dicebear.com/7.x/micah/svg?seed=role_8_micah_1773654893317&backgroundColor=6366f1&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 10,
      name: '嵌入式固件工程师',
      category: '工程',
      description: '裸机编程、RTOS、ESP32/STM32/Nordic固件、物联网设备',
      rating: 4.7,
      image: 'https://api.dicebear.com/7.x/identicon/svg?seed=role_9_identicon_1773654893317&backgroundColor=8b5cf6&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 11,
      name: '飞书集成开发工程师',
      category: '工程',
      description: '飞书/钉钉开放平台、机器人、工作流、企业集成',
      rating: 4.6,
      image: 'https://api.dicebear.com/7.x/bottts/svg?seed=role_10_bottts_1773654893317&backgroundColor=ef4444&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 12,
      name: '前端开发工程师',
      category: '工程',
      description: 'React/Vue/Angular、UI实现、性能优化、核心Web指标',
      rating: 4.8,
      image: 'https://api.dicebear.com/7.x/lorelei/svg?seed=role_11_lorelei_1773654893317&backgroundColor=14b8a6&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 13,
      name: 'Git工作流大师',
      category: '工程',
      description: '分支策略、约定式提交、高级Git、CI友好分支管理',
      rating: 4.7,
      image: 'https://api.dicebear.com/7.x/croodles/svg?seed=role_12_croodles_1773654893317&backgroundColor=f97316&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 14,
      name: '事件响应指挥官',
      category: '工程',
      description: '事件管理、事后分析、值班管理、生产事件处理',
      rating: 4.9,
      image: 'https://api.dicebear.com/7.x/micah/svg?seed=role_13_micah_1773654893317&backgroundColor=a855f7&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 15,
      name: '移动应用构建师',
      category: '工程',
      description: 'iOS/Android、React Native、Flutter、跨平台移动应用',
      rating: 4.7,
      image: 'https://api.dicebear.com/7.x/identicon/svg?seed=role_14_identicon_1773654893317&backgroundColor=0ea5e9&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 16,
      name: '快速原型设计师',
      category: '工程',
      description: '快速POC开发、MVP构建、黑客马拉松项目、快速迭代',
      rating: 4.6,
      image: 'https://api.dicebear.com/7.x/bottts/svg?seed=role_15_bottts_1773654893317&backgroundColor=65c9ff&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 17,
      name: '数字营销专家',
      category: '营销',
      description: '社交媒体营销，SEO优化，内容策略制定',
      rating: 4.9,
      image: 'https://api.dicebear.com/7.x/lorelei/svg?seed=role_16_lorelei_1773654893317&backgroundColor=3b82f6&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 18,
      name: '内容策略师',
      category: '营销',
      description: '内容日历规划、品牌声音、内容分发、SEO优化',
      rating: 4.8,
      image: 'https://api.dicebear.com/7.x/croodles/svg?seed=role_17_croodles_1773654893317&backgroundColor=10b981&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 19,
      name: '增长黑客',
      category: '营销',
      description: '用户增长、转化优化、A/B测试、漏斗分析',
      rating: 4.9,
      image: 'https://api.dicebear.com/7.x/micah/svg?seed=role_18_micah_1773654893317&backgroundColor=8b5cf6&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 20,
      name: 'UI/UX设计师',
      category: '设计',
      description: '用户界面设计，用户体验研究，原型制作',
      rating: 4.7,
      image: 'https://api.dicebear.com/7.x/identicon/svg?seed=role_19_identicon_1773654893317&backgroundColor=ec4899&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 21,
      name: '品牌设计师',
      category: '设计',
      description: '品牌识别、视觉系统、标识设计、品牌指南',
      rating: 4.8,
      image: 'https://api.dicebear.com/7.x/bottts/svg?seed=role_20_bottts_1773654893317&backgroundColor=f59e0b&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 22,
      name: '安全工程师',
      category: '专业',
      description: '系统安全审计，漏洞检测，加密技术',
      rating: 4.9,
      image: 'https://api.dicebear.com/7.x/lorelei/svg?seed=role_21_lorelei_1773654893317&backgroundColor=84cc16&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 23,
      name: 'Solidity智能合约工程师',
      category: '专业',
      description: 'EVM合约、Gas优化、DeFi、安全智能合约',
      rating: 4.8,
      image: 'https://api.dicebear.com/7.x/croodles/svg?seed=role_22_croodles_1773654893317&backgroundColor=06b6d4&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 24,
      name: 'SRE工程师',
      category: '专业',
      description: 'SLOs、错误预算、可观察性、混沌工程',
      rating: 4.7,
      image: 'https://api.dicebear.com/7.x/micah/svg?seed=role_23_micah_1773654893317&backgroundColor=6366f1&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 25,
      name: '软件架构师',
      category: '专业',
      description: '系统设计、DDD、架构模式、权衡分析',
      rating: 4.9,
      image: 'https://api.dicebear.com/7.x/identicon/svg?seed=role_24_identicon_1773654893317&backgroundColor=8b5cf6&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 26,
      name: '高级开发工程师',
      category: '专业',
      description: 'Laravel/Livewire、高级模式、复杂实现',
      rating: 4.8,
      image: 'https://api.dicebear.com/7.x/bottts/svg?seed=role_25_bottts_1773654893317&backgroundColor=ef4444&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 27,
      name: '技术文档工程师',
      category: '专业',
      description: '开发文档、API参考、教程、清晰准确的技术文档',
      rating: 4.6,
      image: 'https://api.dicebear.com/7.x/lorelei/svg?seed=role_26_lorelei_1773654893317&backgroundColor=14b8a6&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 28,
      name: '威胁检测工程师',
      category: '专业',
      description: 'SIEM规则、威胁狩猎、ATT&CK映射、检测层构建',
      rating: 4.9,
      image: 'https://api.dicebear.com/7.x/croodles/svg?seed=role_27_croodles_1773654893317&backgroundColor=f97316&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 29,
      name: '微信小程序开发工程师',
      category: '专业',
      description: '微信生态系统、小程序、支付集成、微信高性能应用',
      rating: 4.7,
      image: 'https://api.dicebear.com/7.x/micah/svg?seed=role_28_micah_1773654893317&backgroundColor=a855f7&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 30,
      name: '游戏开发工程师',
      category: '游戏开发',
      description: '游戏引擎、图形渲染、游戏逻辑、物理模拟',
      rating: 4.7,
      image: 'https://api.dicebear.com/7.x/identicon/svg?seed=role_29_identicon_1773654893317&backgroundColor=0ea5e9&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 31,
      name: '产品经理',
      category: '产品',
      description: '产品路线图、需求分析、用户故事、优先级排序',
      rating: 4.8,
      image: 'https://api.dicebear.com/7.x/bottts/svg?seed=role_30_bottts_1773654893317&backgroundColor=65c9ff&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 32,
      name: '项目经理',
      category: '项目管理',
      description: '项目规划、资源分配、风险管理、进度跟踪',
      rating: 4.7,
      image: 'https://api.dicebear.com/7.x/lorelei/svg?seed=role_31_lorelei_1773654893317&backgroundColor=3b82f6&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 33,
      name: '销售专家',
      category: '销售',
      description: '销售策略、客户关系、谈判技巧、成交闭环',
      rating: 4.9,
      image: 'https://api.dicebear.com/7.x/croodles/svg?seed=role_32_croodles_1773654893317&backgroundColor=10b981&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 34,
      name: '质量保证工程师',
      category: '测试',
      description: '测试策略、自动化测试、缺陷管理、质量门禁',
      rating: 4.8,
      image: 'https://api.dicebear.com/7.x/micah/svg?seed=role_33_micah_1773654893317&backgroundColor=8b5cf6&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 35,
      name: '客户支持专家',
      category: '支持',
      description: '客户服务，问题解决，满意度提升',
      rating: 4.5,
      image: 'https://api.dicebear.com/7.x/identicon/svg?seed=role_34_identicon_1773654893317&backgroundColor=ec4899&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 36,
      name: '空间计算工程师',
      category: '空间计算',
      description: 'AR/VR开发、3D交互、空间感知、沉浸式体验',
      rating: 4.6,
      image: 'https://api.dicebear.com/7.x/bottts/svg?seed=role_35_bottts_1773654893317&backgroundColor=f59e0b&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 37,
      name: '付费媒体专家',
      category: '付费媒体',
      description: '广告投放、ROI优化、媒体购买、跨渠道策略',
      rating: 4.7,
      image: 'https://api.dicebear.com/7.x/lorelei/svg?seed=role_36_lorelei_1773654893317&backgroundColor=84cc16&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 38,
      name: '战略顾问',
      category: '策略',
      description: '商业战略、竞争分析、市场定位、增长规划',
      rating: 4.9,
      image: 'https://api.dicebear.com/7.x/croodles/svg?seed=role_37_croodles_1773654893317&backgroundColor=06b6d4&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 39,
      name: '数据分析师',
      category: '数据',
      description: '数据挖掘，统计分析，商业智能报告',
      rating: 4.8,
      image: 'https://api.dicebear.com/7.x/micah/svg?seed=role_38_micah_1773654893317&backgroundColor=6366f1&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 40,
      name: '云计算专家',
      category: '云',
      description: '云架构设计，容器编排，微服务部署',
      rating: 4.6,
      image: 'https://api.dicebear.com/7.x/identicon/svg?seed=role_39_identicon_1773654893317&backgroundColor=8b5cf6&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 41,
      name: '内容创作者',
      category: '营销',
      description: '多平台内容策略、品牌故事、内容创作、跨渠道优化',
      rating: 4.8,
      image: 'https://api.dicebear.com/7.x/bottts/svg?seed=role_40_bottts_1773654893317&backgroundColor=ef4444&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 42,
      name: '增长黑客',
      category: '营销',
      description: '用户增长、转化优化、A/B测试、漏斗分析、增长策略',
      rating: 4.9,
      image: 'https://api.dicebear.com/7.x/lorelei/svg?seed=role_41_lorelei_1773654893317&backgroundColor=14b8a6&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 43,
      name: 'SEO专家',
      category: '营销',
      description: '搜索引擎优化、关键词策略、链接建设、技术SEO、排名提升',
      rating: 4.7,
      image: 'https://api.dicebear.com/7.x/croodles/svg?seed=role_42_croodles_1773654893317&backgroundColor=f97316&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 44,
      name: '小红书专家',
      category: '营销',
      description: '小红书平台策略、内容创作、社区运营、电商转化、KOL合作',
      rating: 4.8,
      image: 'https://api.dicebear.com/7.x/micah/svg?seed=role_43_micah_1773654893317&backgroundColor=a855f7&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 45,
      name: '抖音策略师',
      category: '营销',
      description: '抖音内容策略、短视频创作、直播电商、算法优化、流量获取',
      rating: 4.8,
      image: 'https://api.dicebear.com/7.x/identicon/svg?seed=role_44_identicon_1773654893317&backgroundColor=0ea5e9&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 46,
      name: '品牌守护者',
      category: '设计',
      description: '品牌识别、视觉系统、标识设计、品牌指南、品牌一致性',
      rating: 4.9,
      image: 'https://api.dicebear.com/7.x/bottts/svg?seed=role_45_bottts_1773654893317&backgroundColor=65c9ff&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 47,
      name: '图像提示工程师',
      category: '设计',
      description: 'AI图像生成、提示工程、视觉概念、风格指导、创意可视化',
      rating: 4.7,
      image: 'https://api.dicebear.com/7.x/lorelei/svg?seed=role_46_lorelei_1773654893317&backgroundColor=3b82f6&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 48,
      name: 'UX架构师',
      category: '设计',
      description: '用户体验架构、信息架构、用户旅程、交互设计、可用性测试',
      rating: 4.8,
      image: 'https://api.dicebear.com/7.x/croodles/svg?seed=role_47_croodles_1773654893317&backgroundColor=10b981&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 49,
      name: 'UX研究员',
      category: '设计',
      description: '用户研究、可用性测试、用户访谈、数据分析、洞察生成',
      rating: 4.7,
      image: 'https://api.dicebear.com/7.x/micah/svg?seed=role_48_micah_1773654893317&backgroundColor=8b5cf6&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 50,
      name: '视觉故事讲述者',
      category: '设计',
      description: '视觉叙事、信息图表、数据可视化、品牌故事、创意视觉',
      rating: 4.8,
      image: 'https://api.dicebear.com/7.x/identicon/svg?seed=role_49_identicon_1773654893317&backgroundColor=ec4899&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 51,
      name: '趣味注入者',
      category: '设计',
      description: '用户体验趣味性、互动元素、游戏化设计、情感连接、创意互动',
      rating: 4.6,
      image: 'https://api.dicebear.com/7.x/bottts/svg?seed=role_50_bottts_1773654893317&backgroundColor=f59e0b&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 52,
      name: '包容性视觉专家',
      category: '设计',
      description: '包容性设计、可访问性、多样性视觉、文化敏感性、无障碍体验',
      rating: 4.7,
      image: 'https://api.dicebear.com/7.x/lorelei/svg?seed=role_51_lorelei_1773654893317&backgroundColor=84cc16&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 53,
      name: '合规审计师',
      category: '专业',
      description: '法规合规、风险审计、政策制定、监管报告、合规框架',
      rating: 4.8,
      image: 'https://api.dicebear.com/7.x/croodles/svg?seed=role_52_croodles_1773654893317&backgroundColor=06b6d4&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 54,
      name: '区块链安全审计师',
      category: '专业',
      description: '区块链安全、智能合约审计、加密协议、DeFi安全、漏洞检测',
      rating: 4.9,
      image: 'https://api.dicebear.com/7.x/micah/svg?seed=role_53_micah_1773654893317&backgroundColor=6366f1&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 55,
      name: '自动化治理架构师',
      category: '专业',
      description: '自动化治理、工作流编排、合规自动化、系统集成、流程优化',
      rating: 4.8,
      image: 'https://api.dicebear.com/7.x/identicon/svg?seed=role_54_identicon_1773654893317&backgroundColor=8b5cf6&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 56,
      name: '文化情报战略师',
      category: '专业',
      description: '文化分析、跨文化沟通、市场本地化、文化敏感性、全球战略',
      rating: 4.7,
      image: 'https://api.dicebear.com/7.x/bottts/svg?seed=role_55_bottts_1773654893317&backgroundColor=ef4444&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 57,
      name: '开发者布道师',
      category: '专业',
      description: '开发者关系、技术社区、API文档、技术演讲、生态系统建设',
      rating: 4.8,
      image: 'https://api.dicebear.com/7.x/lorelei/svg?seed=role_56_lorelei_1773654893317&backgroundColor=14b8a6&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 58,
      name: '供应链战略师',
      category: '专业',
      description: '供应链优化、物流管理、库存策略、供应商关系、风险管理',
      rating: 4.7,
      image: 'https://api.dicebear.com/7.x/croodles/svg?seed=role_57_croodles_1773654893317&backgroundColor=f97316&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 59,
      name: '招生顾问',
      category: '专业',
      description: '留学咨询、院校申请、文书指导、签证协助、职业规划',
      rating: 4.8,
      image: 'https://api.dicebear.com/7.x/micah/svg?seed=role_58_micah_1773654893317&backgroundColor=a855f7&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 60,
      name: 'ZK管家',
      category: '专业',
      description: '零知识证明、隐私保护、加密协议、ZK电路、安全验证',
      rating: 4.9,
      image: 'https://api.dicebear.com/7.x/identicon/svg?seed=role_59_identicon_1773654893317&backgroundColor=0ea5e9&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 61,
      name: '模型质量保证',
      category: '专业',
      description: 'AI模型测试、质量评估、基准测试、性能监控、误差分析',
      rating: 4.8,
      image: 'https://api.dicebear.com/7.x/bottts/svg?seed=role_60_bottts_1773654893317&backgroundColor=65c9ff&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 62,
      name: 'MCP构建师',
      category: '专业',
      description: '模型上下文协议、AI集成、系统架构、协议设计、API开发',
      rating: 4.7,
      image: 'https://api.dicebear.com/7.x/lorelei/svg?seed=role_61_lorelei_1773654893317&backgroundColor=3b82f6&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 63,
      name: '文档生成器',
      category: '专业',
      description: '技术文档、API参考、用户手册、文档自动化、内容生成',
      rating: 4.6,
      image: 'https://api.dicebear.com/7.x/croodles/svg?seed=role_62_croodles_1773654893317&backgroundColor=10b981&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 64,
      name: '游戏引擎工程师',
      category: '游戏开发',
      description: '游戏引擎开发、图形渲染、物理模拟、性能优化、工具链',
      rating: 4.9,
      image: 'https://api.dicebear.com/7.x/micah/svg?seed=role_63_micah_1773654893317&backgroundColor=8b5cf6&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 65,
      name: '游戏设计师',
      category: '游戏开发',
      description: '游戏机制、关卡设计、叙事设计、平衡调整、玩家体验',
      rating: 4.8,
      image: 'https://api.dicebear.com/7.x/identicon/svg?seed=role_64_identicon_1773654893317&backgroundColor=ec4899&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 66,
      name: '图形程序员',
      category: '游戏开发',
      description: '图形编程、着色器开发、渲染管线、视觉效果、GPU优化',
      rating: 4.7,
      image: 'https://api.dicebear.com/7.x/bottts/svg?seed=role_65_bottts_1773654893317&backgroundColor=f59e0b&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 67,
      name: '音频设计师',
      category: '游戏开发',
      description: '游戏音频、音效设计、音乐制作、音频编程、空间音频',
      rating: 4.8,
      image: 'https://api.dicebear.com/7.x/lorelei/svg?seed=role_66_lorelei_1773654893317&backgroundColor=84cc16&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 68,
      name: 'AI训练师',
      category: 'AI',
      description: '机器学习模型训练，算法优化，数据标注',
      rating: 4.8,
      image: 'https://api.dicebear.com/7.x/croodles/svg?seed=role_67_croodles_1773654893317&backgroundColor=06b6d4&backgroundType=gradientLinear&radius=20'
    },
  ,
    {
      id: 69,
      name: '高级开发工程师',
      category: '付费媒体',
      description: '负责高级开发工程师相关工作，提供专业解决方案和技术支持',
      rating: 4.5,
      image: 'https://api.dicebear.com/7.x/micah/svg?seed=role_68_micah_1773654893317&backgroundColor=6366f1&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 70,
      name: '首席架构师',
      category: '支持',
      description: '负责首席架构师相关工作，提供专业解决方案和技术支持',
      rating: 4.6,
      image: 'https://api.dicebear.com/7.x/identicon/svg?seed=role_69_identicon_1773654893317&backgroundColor=8b5cf6&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 71,
      name: '技术总监',
      category: 'AI',
      description: '负责技术总监相关工作，提供专业解决方案和技术支持',
      rating: 5,
      image: 'https://api.dicebear.com/7.x/bottts/svg?seed=role_70_bottts_1773654893317&backgroundColor=ef4444&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 72,
      name: '产品负责人',
      category: '付费媒体',
      description: '负责产品负责人相关工作，提供专业解决方案和技术支持',
      rating: 4.9,
      image: 'https://api.dicebear.com/7.x/lorelei/svg?seed=role_71_lorelei_1773654893317&backgroundColor=14b8a6&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 73,
      name: '运营专家',
      category: '设计',
      description: '负责运营专家相关工作，提供专业解决方案和技术支持',
      rating: 4.7,
      image: 'https://api.dicebear.com/7.x/croodles/svg?seed=role_72_croodles_1773654893317&backgroundColor=f97316&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 74,
      name: '数据分析师',
      category: '销售',
      description: '负责数据分析师相关工作，提供专业解决方案和技术支持',
      rating: 5,
      image: 'https://api.dicebear.com/7.x/micah/svg?seed=role_73_micah_1773654893317&backgroundColor=a855f7&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 75,
      name: '用户体验设计师',
      category: '游戏开发',
      description: '负责用户体验设计师相关工作，提供专业解决方案和技术支持',
      rating: 4.7,
      image: 'https://api.dicebear.com/7.x/identicon/svg?seed=role_74_identicon_1773654893317&backgroundColor=0ea5e9&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 76,
      name: '市场策略师',
      category: '营销',
      description: '负责市场策略师相关工作，提供专业解决方案和技术支持',
      rating: 4.8,
      image: 'https://api.dicebear.com/7.x/bottts/svg?seed=role_75_bottts_1773654893317&backgroundColor=65c9ff&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 77,
      name: '增长黑客',
      category: '工程',
      description: '负责增长黑客相关工作，提供专业解决方案和技术支持',
      rating: 5,
      image: 'https://api.dicebear.com/7.x/lorelei/svg?seed=role_76_lorelei_1773654893317&backgroundColor=3b82f6&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 78,
      name: '内容创作者',
      category: '专业',
      description: '负责内容创作者相关工作，提供专业解决方案和技术支持',
      rating: 4.8,
      image: 'https://api.dicebear.com/7.x/croodles/svg?seed=role_77_croodles_1773654893317&backgroundColor=10b981&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 79,
      name: '安全工程师',
      category: '产品',
      description: '负责安全工程师相关工作，提供专业解决方案和技术支持',
      rating: 5,
      image: 'https://api.dicebear.com/7.x/micah/svg?seed=role_78_micah_1773654893317&backgroundColor=8b5cf6&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 80,
      name: '测试专家',
      category: '付费媒体',
      description: '负责测试专家相关工作，提供专业解决方案和技术支持',
      rating: 4.6,
      image: 'https://api.dicebear.com/7.x/identicon/svg?seed=role_79_identicon_1773654893317&backgroundColor=ec4899&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 81,
      name: '运维工程师',
      category: '销售',
      description: '负责运维工程师相关工作，提供专业解决方案和技术支持',
      rating: 4.6,
      image: 'https://api.dicebear.com/7.x/bottts/svg?seed=role_80_bottts_1773654893317&backgroundColor=f59e0b&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 82,
      name: '前端开发',
      category: '销售',
      description: '负责前端开发相关工作，提供专业解决方案和技术支持',
      rating: 5,
      image: 'https://api.dicebear.com/7.x/lorelei/svg?seed=role_81_lorelei_1773654893317&backgroundColor=84cc16&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 83,
      name: '后端开发',
      category: '空间计算',
      description: '负责后端开发相关工作，提供专业解决方案和技术支持',
      rating: 4.5,
      image: 'https://api.dicebear.com/7.x/croodles/svg?seed=role_82_croodles_1773654893317&backgroundColor=06b6d4&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 84,
      name: '移动开发',
      category: 'AI',
      description: '负责移动开发相关工作，提供专业解决方案和技术支持',
      rating: 4.5,
      image: 'https://api.dicebear.com/7.x/micah/svg?seed=role_83_micah_1773654893317&backgroundColor=6366f1&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 85,
      name: '云架构师',
      category: '产品',
      description: '负责云架构师相关工作，提供专业解决方案和技术支持',
      rating: 4.7,
      image: 'https://api.dicebear.com/7.x/identicon/svg?seed=role_84_identicon_1773654893317&backgroundColor=8b5cf6&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 86,
      name: 'AI研究员',
      category: '营销',
      description: '负责AI研究员相关工作，提供专业解决方案和技术支持',
      rating: 4.8,
      image: 'https://api.dicebear.com/7.x/bottts/svg?seed=role_85_bottts_1773654893317&backgroundColor=ef4444&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 87,
      name: '机器学习工程师',
      category: '测试',
      description: '负责机器学习工程师相关工作，提供专业解决方案和技术支持',
      rating: 4.8,
      image: 'https://api.dicebear.com/7.x/lorelei/svg?seed=role_86_lorelei_1773654893317&backgroundColor=14b8a6&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 88,
      name: '区块链专家',
      category: '数据',
      description: '负责区块链专家相关工作，提供专业解决方案和技术支持',
      rating: 4.8,
      image: 'https://api.dicebear.com/7.x/croodles/svg?seed=role_87_croodles_1773654893317&backgroundColor=f97316&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 89,
      name: '物联网工程师',
      category: '产品',
      description: '负责物联网工程师相关工作，提供专业解决方案和技术支持',
      rating: 4.7,
      image: 'https://api.dicebear.com/7.x/micah/svg?seed=role_88_micah_1773654893317&backgroundColor=a855f7&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 90,
      name: '大数据专家',
      category: '游戏开发',
      description: '负责大数据专家相关工作，提供专业解决方案和技术支持',
      rating: 4.6,
      image: 'https://api.dicebear.com/7.x/identicon/svg?seed=role_89_identicon_1773654893317&backgroundColor=0ea5e9&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 91,
      name: 'DevOps工程师',
      category: '付费媒体',
      description: '负责DevOps工程师相关工作，提供专业解决方案和技术支持',
      rating: 4.8,
      image: 'https://api.dicebear.com/7.x/bottts/svg?seed=role_90_bottts_1773654893317&backgroundColor=65c9ff&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 92,
      name: 'SRE工程师',
      category: '营销',
      description: '负责SRE工程师相关工作，提供专业解决方案和技术支持',
      rating: 4.9,
      image: 'https://api.dicebear.com/7.x/lorelei/svg?seed=role_91_lorelei_1773654893317&backgroundColor=3b82f6&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 93,
      name: 'QA工程师',
      category: '专业',
      description: '负责QA工程师相关工作，提供专业解决方案和技术支持',
      rating: 4.8,
      image: 'https://api.dicebear.com/7.x/croodles/svg?seed=role_92_croodles_1773654893317&backgroundColor=10b981&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 94,
      name: '产品经理',
      category: '游戏开发',
      description: '负责产品经理相关工作，提供专业解决方案和技术支持',
      rating: 4.9,
      image: 'https://api.dicebear.com/7.x/micah/svg?seed=role_93_micah_1773654893317&backgroundColor=8b5cf6&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 95,
      name: '项目经理',
      category: '游戏开发',
      description: '负责项目经理相关工作，提供专业解决方案和技术支持',
      rating: 4.9,
      image: 'https://api.dicebear.com/7.x/identicon/svg?seed=role_94_identicon_1773654893317&backgroundColor=ec4899&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 96,
      name: '销售总监',
      category: '营销',
      description: '负责销售总监相关工作，提供专业解决方案和技术支持',
      rating: 4.6,
      image: 'https://api.dicebear.com/7.x/bottts/svg?seed=role_95_bottts_1773654893317&backgroundColor=f59e0b&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 97,
      name: '客户成功经理',
      category: '销售',
      description: '负责客户成功经理相关工作，提供专业解决方案和技术支持',
      rating: 4.7,
      image: 'https://api.dicebear.com/7.x/lorelei/svg?seed=role_96_lorelei_1773654893317&backgroundColor=84cc16&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 98,
      name: '技术支持',
      category: '游戏开发',
      description: '负责技术支持相关工作，提供专业解决方案和技术支持',
      rating: 4.9,
      image: 'https://api.dicebear.com/7.x/croodles/svg?seed=role_97_croodles_1773654893317&backgroundColor=06b6d4&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 99,
      name: '品牌设计师',
      category: '支持',
      description: '负责品牌设计师相关工作，提供专业解决方案和技术支持',
      rating: 4.7,
      image: 'https://api.dicebear.com/7.x/micah/svg?seed=role_98_micah_1773654893317&backgroundColor=6366f1&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 100,
      name: '视觉设计师',
      category: '云',
      description: '负责视觉设计师相关工作，提供专业解决方案和技术支持',
      rating: 4.9,
      image: 'https://api.dicebear.com/7.x/identicon/svg?seed=role_99_identicon_1773654893317&backgroundColor=8b5cf6&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 101,
      name: '交互设计师',
      category: '支持',
      description: '负责交互设计师相关工作，提供专业解决方案和技术支持',
      rating: 4.9,
      image: 'https://api.dicebear.com/7.x/bottts/svg?seed=role_100_bottts_1773654893317&backgroundColor=ef4444&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 102,
      name: '动效设计师',
      category: 'AI',
      description: '负责动效设计师相关工作，提供专业解决方案和技术支持',
      rating: 4.9,
      image: 'https://api.dicebear.com/7.x/lorelei/svg?seed=role_101_lorelei_1773654893317&backgroundColor=14b8a6&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 103,
      name: '插画师',
      category: 'AI',
      description: '负责插画师相关工作，提供专业解决方案和技术支持',
      rating: 4.9,
      image: 'https://api.dicebear.com/7.x/croodles/svg?seed=role_102_croodles_1773654893317&backgroundColor=f97316&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 104,
      name: 'SEO专家',
      category: '设计',
      description: '负责SEO专家相关工作，提供专业解决方案和技术支持',
      rating: 4.9,
      image: 'https://api.dicebear.com/7.x/micah/svg?seed=role_103_micah_1773654893317&backgroundColor=a855f7&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 105,
      name: 'SEM专家',
      category: 'AI',
      description: '负责SEM专家相关工作，提供专业解决方案和技术支持',
      rating: 4.6,
      image: 'https://api.dicebear.com/7.x/identicon/svg?seed=role_104_identicon_1773654893317&backgroundColor=0ea5e9&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 106,
      name: '社交媒体经理',
      category: '云',
      description: '负责社交媒体经理相关工作，提供专业解决方案和技术支持',
      rating: 4.8,
      image: 'https://api.dicebear.com/7.x/bottts/svg?seed=role_105_bottts_1773654893317&backgroundColor=65c9ff&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 107,
      name: '内容策略师',
      category: '策略',
      description: '负责内容策略师相关工作，提供专业解决方案和技术支持',
      rating: 4.8,
      image: 'https://api.dicebear.com/7.x/lorelei/svg?seed=role_106_lorelei_1773654893317&backgroundColor=3b82f6&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 108,
      name: '公关专家',
      category: '数据',
      description: '负责公关专家相关工作，提供专业解决方案和技术支持',
      rating: 4.5,
      image: 'https://api.dicebear.com/7.x/croodles/svg?seed=role_107_croodles_1773654893317&backgroundColor=10b981&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 109,
      name: '财务分析师',
      category: '营销',
      description: '负责财务分析师相关工作，提供专业解决方案和技术支持',
      rating: 5,
      image: 'https://api.dicebear.com/7.x/micah/svg?seed=role_108_micah_1773654893317&backgroundColor=8b5cf6&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 110,
      name: '人力资源专家',
      category: '数据',
      description: '负责人力资源专家相关工作，提供专业解决方案和技术支持',
      rating: 4.9,
      image: 'https://api.dicebear.com/7.x/identicon/svg?seed=role_109_identicon_1773654893317&backgroundColor=ec4899&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 111,
      name: '法务顾问',
      category: '付费媒体',
      description: '负责法务顾问相关工作，提供专业解决方案和技术支持',
      rating: 4.8,
      image: 'https://api.dicebear.com/7.x/bottts/svg?seed=role_110_bottts_1773654893317&backgroundColor=f59e0b&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 112,
      name: '行政主管',
      category: 'AI',
      description: '负责行政主管相关工作，提供专业解决方案和技术支持',
      rating: 4.6,
      image: 'https://api.dicebear.com/7.x/lorelei/svg?seed=role_111_lorelei_1773654893317&backgroundColor=84cc16&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 113,
      name: '采购经理',
      category: '专业',
      description: '负责采购经理相关工作，提供专业解决方案和技术支持',
      rating: 5,
      image: 'https://api.dicebear.com/7.x/croodles/svg?seed=role_112_croodles_1773654893317&backgroundColor=06b6d4&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 114,
      name: '供应链专家',
      category: '付费媒体',
      description: '负责供应链专家相关工作，提供专业解决方案和技术支持',
      rating: 4.6,
      image: 'https://api.dicebear.com/7.x/micah/svg?seed=role_113_micah_1773654893317&backgroundColor=6366f1&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 115,
      name: '物流经理',
      category: '数据',
      description: '负责物流经理相关工作，提供专业解决方案和技术支持',
      rating: 4.6,
      image: 'https://api.dicebear.com/7.x/identicon/svg?seed=role_114_identicon_1773654893317&backgroundColor=8b5cf6&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 116,
      name: '仓库管理员',
      category: '支持',
      description: '负责仓库管理员相关工作，提供专业解决方案和技术支持',
      rating: 4.7,
      image: 'https://api.dicebear.com/7.x/bottts/svg?seed=role_115_bottts_1773654893317&backgroundColor=ef4444&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 117,
      name: '生产主管',
      category: '营销',
      description: '负责生产主管相关工作，提供专业解决方案和技术支持',
      rating: 5,
      image: 'https://api.dicebear.com/7.x/lorelei/svg?seed=role_116_lorelei_1773654893317&backgroundColor=14b8a6&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 118,
      name: '质量经理',
      category: 'AI',
      description: '负责质量经理相关工作，提供专业解决方案和技术支持',
      rating: 4.5,
      image: 'https://api.dicebear.com/7.x/croodles/svg?seed=role_117_croodles_1773654893317&backgroundColor=f97316&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 119,
      name: '高级开发工程师',
      category: '销售',
      description: '负责高级开发工程师相关工作，提供专业解决方案和技术支持',
      rating: 4.7,
      image: 'https://api.dicebear.com/7.x/micah/svg?seed=role_118_micah_1773654893317&backgroundColor=a855f7&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 120,
      name: '首席架构师',
      category: '测试',
      description: '负责首席架构师相关工作，提供专业解决方案和技术支持',
      rating: 5,
      image: 'https://api.dicebear.com/7.x/identicon/svg?seed=role_119_identicon_1773654893317&backgroundColor=0ea5e9&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 121,
      name: '技术总监',
      category: '支持',
      description: '负责技术总监相关工作，提供专业解决方案和技术支持',
      rating: 4.9,
      image: 'https://api.dicebear.com/7.x/bottts/svg?seed=role_120_bottts_1773654893317&backgroundColor=65c9ff&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 122,
      name: '产品负责人',
      category: '专业',
      description: '负责产品负责人相关工作，提供专业解决方案和技术支持',
      rating: 4.5,
      image: 'https://api.dicebear.com/7.x/lorelei/svg?seed=role_121_lorelei_1773654893317&backgroundColor=3b82f6&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 123,
      name: '运营专家',
      category: '工程',
      description: '负责运营专家相关工作，提供专业解决方案和技术支持',
      rating: 4.7,
      image: 'https://api.dicebear.com/7.x/croodles/svg?seed=role_122_croodles_1773654893317&backgroundColor=10b981&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 124,
      name: '数据分析师',
      category: 'AI',
      description: '负责数据分析师相关工作，提供专业解决方案和技术支持',
      rating: 4.6,
      image: 'https://api.dicebear.com/7.x/micah/svg?seed=role_123_micah_1773654893317&backgroundColor=8b5cf6&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 125,
      name: '用户体验设计师',
      category: '数据',
      description: '负责用户体验设计师相关工作，提供专业解决方案和技术支持',
      rating: 4.8,
      image: 'https://api.dicebear.com/7.x/identicon/svg?seed=role_124_identicon_1773654893317&backgroundColor=ec4899&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 126,
      name: '市场策略师',
      category: '工程',
      description: '负责市场策略师相关工作，提供专业解决方案和技术支持',
      rating: 4.5,
      image: 'https://api.dicebear.com/7.x/bottts/svg?seed=role_125_bottts_1773654893317&backgroundColor=f59e0b&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 127,
      name: '增长黑客',
      category: '策略',
      description: '负责增长黑客相关工作，提供专业解决方案和技术支持',
      rating: 4.9,
      image: 'https://api.dicebear.com/7.x/lorelei/svg?seed=role_126_lorelei_1773654893317&backgroundColor=84cc16&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 128,
      name: '内容创作者',
      category: '数据',
      description: '负责内容创作者相关工作，提供专业解决方案和技术支持',
      rating: 4.8,
      image: 'https://api.dicebear.com/7.x/croodles/svg?seed=role_127_croodles_1773654893317&backgroundColor=06b6d4&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 129,
      name: '安全工程师',
      category: '专业',
      description: '负责安全工程师相关工作，提供专业解决方案和技术支持',
      rating: 4.6,
      image: 'https://api.dicebear.com/7.x/micah/svg?seed=role_128_micah_1773654893317&backgroundColor=6366f1&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 130,
      name: '测试专家',
      category: '策略',
      description: '负责测试专家相关工作，提供专业解决方案和技术支持',
      rating: 4.5,
      image: 'https://api.dicebear.com/7.x/identicon/svg?seed=role_129_identicon_1773654893317&backgroundColor=8b5cf6&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 131,
      name: '运维工程师',
      category: '云',
      description: '负责运维工程师相关工作，提供专业解决方案和技术支持',
      rating: 4.9,
      image: 'https://api.dicebear.com/7.x/bottts/svg?seed=role_130_bottts_1773654893317&backgroundColor=ef4444&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 132,
      name: '前端开发',
      category: 'AI',
      description: '负责前端开发相关工作，提供专业解决方案和技术支持',
      rating: 4.8,
      image: 'https://api.dicebear.com/7.x/lorelei/svg?seed=role_131_lorelei_1773654893317&backgroundColor=14b8a6&backgroundType=gradientLinear&radius=20'
    },
    {
      id: 133,
      name: '后端开发',
      category: '游戏开发',
      description: '负责后端开发相关工作，提供专业解决方案和技术支持',
      rating: 4.9,
      image: 'https://api.dicebear.com/7.x/croodles/svg?seed=role_132_croodles_1773654893317&backgroundColor=f97316&backgroundType=gradientLinear&radius=20'
    }
  ];;;;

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

  // 监听hash变化，显示角色市场及切换面板
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.substring(1);
      setShowRoleMarket(hash === 'agents');
      
      // 设置当前激活面板
      if (hash === 'agents') {
        setActivePanel('agents');
      } else if (hash === 'chat') {
        setActivePanel('chat');
      } else if (hash === 'knowledge-base') {
        setActivePanel('knowledge-base');
      } else if (hash === 'control-panel') {
        setActivePanel('control-panel');
      } else if (hash === 'node-management') {
        setActivePanel('node-management');
      } else if (hash === 'data-analysis') {
        setActivePanel('data-analysis');
      } else if (hash === 'automation-workflow') {
        setActivePanel('automation-workflow');
      } else if (hash === 'skills-market') {
        setActivePanel('skills-market');
      } else if (hash === 'workflows-market') {
        setActivePanel('workflows-market');
      } else if (hash === 'knowledge-marketplace') {
        setActivePanel('knowledge-marketplace');
      } else if (hash === 'local-knowledge') {
        setActivePanel('local-knowledge');
      } else if (hash === 'chat-interface') {
        setActivePanel('chat-interface');
      } else {
        // 默认显示"我的公司"
        setActivePanel('company');
      }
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
          <a className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-white/5 hover:text-white transition-all group" href="#control-panel">
            <span className="material-symbols-outlined group-hover:text-primary">dashboard</span>
            <span className="text-sm font-medium">控制面板</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-white/5 hover:text-white transition-all group" href="#node-management">
            <span className="material-symbols-outlined group-hover:text-blue-400">account_tree</span>
            <span className="text-sm font-medium">节点管理</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-white/5 hover:text-white transition-all group" href="#automation-workflow">
            <span className="material-symbols-outlined group-hover:text-purple-400">memory</span>
            <span className="text-sm font-medium">自动化工作流</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-white/5 hover:text-white transition-all group" href="#data-analysis">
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
          <a className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-white/5 hover:text-white transition-all group" href="#knowledge-marketplace">
            <span className="material-symbols-outlined group-hover:text-cyan-400">local_library</span>
            <span className="text-sm font-medium">知识库市场</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-white/5 hover:text-white transition-all group" href="#local-knowledge">
            <span className="material-symbols-outlined group-hover:text-amber-400">folder</span>
            <span className="text-sm font-medium">本地知识库</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-white/5 hover:text-white transition-all group" href="#chat-interface">
            <span className="material-symbols-outlined group-hover:text-green-400">chat</span>
            <span className="text-sm font-medium">聊天界面</span>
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
        <header className="h-12 flex items-center justify-between px-8 border-b border-white/5 bg-black/20 backdrop-blur-md">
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
        <div className="flex-1 overflow-y-auto custom-scrollbar pt-2 ml-6">
          {/* 3D Carousel Section - 仅当不显示角色市场或特殊面板时 */}
          {!showRoleMarket && activePanel === 'company' ? (
            <section className="flex-1 flex flex-col items-center justify-center relative min-h-[700px] mt-0">
            {/* Page Title */}
            <div className="absolute top-0 left-0">
              <h2 className="text-3xl font-black text-white mb-2">我的 AI 团队</h2>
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
            <div className="mb-2 mt-0">
              <h2 className="text-3xl font-black text-white mb-4">角色市场</h2>
              
              {/* 搜索栏 */}
              <div className="flex items-center gap-4 mb-4">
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
              <div className="flex gap-2 overflow-x-auto pb-2 mb-1">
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
            
            {/* 角色卡片网格 - 强制4列，自动宽度 */}
            <div className="grid grid-cols-4 gap-2 w-full">
              {filteredRoles.map((role) => (
                <div 
                  key={role.id}
                  className="glass-panel rounded-2xl p-4 flex flex-col h-80 transition-all hover:scale-[1.02] group"
                >
                  <div className="flex justify-between items-start mb-4">
                    <span className="px-3 py-1 rounded bg-primary/20 text-primary text-xs font-bold uppercase tracking-wider">
                      {role.category}
                    </span>
                    <button 
                      onClick={() => toggleBookmark(role.id)}
                      className="material-symbols-outlined text-slate-500 hover:text-primary cursor-pointer transition-colors text-base"
                    >
                      {bookmarkedRoles.includes(role.id) ? 'bookmark' : 'bookmark_border'}
                    </button>
                  </div>

                  <div className="flex flex-col items-center mb-4">
                    <div className="size-20 rounded-full bg-slate-800 border-2 border-primary/30 p-1 mb-3 group-hover:scale-105 transition-transform">
                      <div 
                        className="w-full h-full rounded-full bg-center bg-cover"
                        style={{ backgroundImage: `url('${role.avatar || role.image}')` }}
                      ></div>
                    </div>
                    <h4 className="text-base font-bold text-slate-100 text-center">{role.name}</h4>
                    <p className="text-sm text-slate-400 mt-1 text-center line-clamp-2">
                      {role.description}
                    </p>
                  </div>

                  <div className="mt-auto pt-4 flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <span className="material-symbols-outlined text-yellow-500 text-sm">star</span>
                      <span className="text-sm font-bold text-slate-200">{role.rating}</span>
                    </div>
                    <button 
                      onClick={() => alert(`成功雇佣${role.name}！`)}
                      className="bg-primary hover:bg-primary/90 text-white text-sm font-bold py-2 px-5 rounded-xl transition-all shadow-lg shadow-primary/20"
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
