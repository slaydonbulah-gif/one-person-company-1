import React, { useState } from 'react';

const RoleMarket: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('全部');
  const [bookmarkedRoles, setBookmarkedRoles] = useState<number[]>([]);

  // 角色数据 - 基于agency-agents开源项目（133个专业AI角色）
  const roles = [
    // 工程类 (23个)
    {
      id: 1,
      name: '全栈开发工程师',
      category: '工程',
      description: '负责前后端开发，数据库设计，系统架构优化',
      rating: 4.8,
      icon: 'code',
      color: 'from-primary to-purple-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=全栈开发工程师&backgroundColor=65c9ff&backgroundType=gradientLinear',
    },
    {
      id: 2,
      name: '后端架构师',
      category: '工程',
      description: 'API设计、数据库架构、云基础设施、微服务',
      rating: 4.9,
      icon: 'architecture',
      color: 'from-primary to-blue-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=后端架构师&backgroundColor=3b82f6&backgroundType=gradientLinear',
    },
    {
      id: 3,
      name: 'AI数据修复工程师',
      category: '工程',
      description: '自愈数据管道、语义聚类、零数据丢失修复',
      rating: 4.8,
      icon: 'data_array',
      color: 'from-emerald-600 to-green-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=AI数据修复工程师&backgroundColor=10b981&backgroundType=gradientLinear',
    },
    {
      id: 4,
      name: 'AI工程师',
      category: '工程',
      description: '机器学习模型、AI集成、数据管道、AI应用开发',
      rating: 4.7,
      icon: 'psychology',
      color: 'from-purple-600 to-pink-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=AI工程师&backgroundColor=8b5cf6&backgroundType=gradientLinear',
    },
    {
      id: 5,
      name: '自主优化架构师',
      category: '工程',
      description: 'LLM路由、成本优化、影子测试、API智能选择',
      rating: 4.9,
      icon: 'auto_awesome',
      color: 'from-orange-600 to-amber-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=自主优化架构师&backgroundColor=f97316&backgroundType=gradientLinear',
    },
    {
      id: 6,
      name: '代码审查员',
      category: '工程',
      description: '建设性代码审查、安全评估、可维护性指导',
      rating: 4.8,
      icon: 'rate_review',
      color: 'from-blue-600 to-cyan-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=代码审查员&backgroundColor=06b6d4&backgroundType=gradientLinear',
    },
    {
      id: 7,
      name: '数据工程师',
      category: '工程',
      description: '数据管道、湖屋架构、ETL/ELT、可靠数据基础设施',
      rating: 4.7,
      icon: 'database',
      color: 'from-emerald-600 to-teal-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=数据工程师&backgroundColor=14b8a6&backgroundType=gradientLinear',
    },
    {
      id: 8,
      name: '数据库优化师',
      category: '工程',
      description: '架构设计、查询优化、索引策略、PostgreSQL/MySQL调优',
      rating: 4.9,
      icon: 'storage',
      color: 'from-indigo-600 to-violet-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=数据库优化师&backgroundColor=6366f1&backgroundType=gradientLinear',
    },
    {
      id: 9,
      name: 'DevOps自动化专家',
      category: '工程',
      description: 'CI/CD、基础设施自动化、云运维、监控',
      rating: 4.8,
      icon: 'settings_suggest',
      color: 'from-green-600 to-emerald-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=DevOps自动化专家&backgroundColor=22c55e&backgroundType=gradientLinear',
    },
    {
      id: 10,
      name: '嵌入式固件工程师',
      category: '工程',
      description: '裸机编程、RTOS、ESP32/STM32/Nordic固件、物联网设备',
      rating: 4.7,
      icon: 'memory',
      color: 'from-gray-600 to-slate-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=嵌入式固件工程师&backgroundColor=64748b&backgroundType=gradientLinear',
    },
    {
      id: 11,
      name: '飞书集成开发工程师',
      category: '工程',
      description: '飞书/钉钉开放平台、机器人、工作流、企业集成',
      rating: 4.6,
      icon: 'apps',
      color: 'from-blue-500 to-indigo-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=飞书集成开发工程师&backgroundColor=3b82f6&backgroundType=gradientLinear',
    },
    {
      id: 12,
      name: '前端开发工程师',
      category: '工程',
      description: 'React/Vue/Angular、UI实现、性能优化、核心Web指标',
      rating: 4.8,
      icon: 'web',
      color: 'from-cyan-600 to-blue-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=前端开发工程师&backgroundColor=06b6d4&backgroundType=gradientLinear',
    },
    {
      id: 13,
      name: 'Git工作流大师',
      category: '工程',
      description: '分支策略、约定式提交、高级Git、CI友好分支管理',
      rating: 4.7,
      icon: 'fork_right',
      color: 'from-orange-600 to-red-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Git工作流大师&backgroundColor=ef4444&backgroundType=gradientLinear',
    },
    {
      id: 14,
      name: '事件响应指挥官',
      category: '工程',
      description: '事件管理、事后分析、值班管理、生产事件处理',
      rating: 4.9,
      icon: 'emergency',
      color: 'from-red-600 to-rose-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=事件响应指挥官&backgroundColor=e11d48&backgroundType=gradientLinear',
    },
    {
      id: 15,
      name: '移动应用构建师',
      category: '工程',
      description: 'iOS/Android、React Native、Flutter、跨平台移动应用',
      rating: 4.7,
      icon: 'phone_android',
      color: 'from-green-600 to-emerald-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=移动应用构建师&backgroundColor=10b981&backgroundType=gradientLinear',
    },
    {
      id: 16,
      name: '快速原型设计师',
      category: '工程',
      description: '快速POC开发、MVP构建、黑客马拉松项目、快速迭代',
      rating: 4.6,
      icon: 'bolt',
      color: 'from-yellow-600 to-amber-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=快速原型设计师&backgroundColor=f59e0b&backgroundType=gradientLinear',
    },
    // 营销类 (26个)
    {
      id: 17,
      name: '数字营销专家',
      category: '营销',
      description: '社交媒体营销，SEO优化，内容策略制定',
      rating: 4.9,
      icon: 'campaign',
      color: 'from-purple-600 to-pink-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=数字营销专家&backgroundColor=d99cf9&backgroundType=gradientLinear',
    },
    {
      id: 18,
      name: '内容策略师',
      category: '营销',
      description: '内容日历规划、品牌声音、内容分发、SEO优化',
      rating: 4.8,
      icon: 'description',
      color: 'from-blue-600 to-indigo-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=内容策略师&backgroundColor=4f46e5&backgroundType=gradientLinear',
    },
    {
      id: 19,
      name: '增长黑客',
      category: '营销',
      description: '用户增长、转化优化、A/B测试、漏斗分析',
      rating: 4.9,
      icon: 'trending_up',
      color: 'from-green-600 to-teal-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=增长黑客&backgroundColor=0d9488&backgroundType=gradientLinear',
    },
    // 设计类 (8个)
    {
      id: 20,
      name: 'UI/UX设计师',
      category: '设计',
      description: '用户界面设计，用户体验研究，原型制作',
      rating: 4.7,
      icon: 'design_services',
      color: 'from-blue-600 to-cyan-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=UIUX设计师&backgroundColor=76e4f7&backgroundType=gradientLinear',
    },
    {
      id: 21,
      name: '品牌设计师',
      category: '设计',
      description: '品牌识别、视觉系统、标识设计、品牌指南',
      rating: 4.8,
      icon: 'palette',
      color: 'from-purple-600 to-fuchsia-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=品牌设计师&backgroundColor=c026d3&backgroundType=gradientLinear',
    },
    // 专业类 (23个)
    {
      id: 22,
      name: '安全工程师',
      category: '专业',
      description: '系统安全审计，漏洞检测，加密技术',
      rating: 4.9,
      icon: 'security',
      color: 'from-indigo-600 to-blue-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=安全工程师&backgroundColor=818cf8&backgroundType=gradientLinear',
    },
    {
      id: 23,
      name: 'Solidity智能合约工程师',
      category: '专业',
      description: 'EVM合约、Gas优化、DeFi、安全智能合约',
      rating: 4.8,
      icon: 'account_balance',
      color: 'from-amber-600 to-orange-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=智能合约工程师&backgroundColor=fbbf24&backgroundType=gradientLinear',
    },
    {
      id: 24,
      name: 'SRE工程师',
      category: '专业',
      description: 'SLOs、错误预算、可观察性、混沌工程',
      rating: 4.7,
      icon: 'monitoring',
      color: 'from-green-600 to-emerald-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=SRE工程师&backgroundColor=22c55e&backgroundType=gradientLinear',
    },
    {
      id: 25,
      name: '软件架构师',
      category: '专业',
      description: '系统设计、DDD、架构模式、权衡分析',
      rating: 4.9,
      icon: 'lan',
      color: 'from-indigo-600 to-purple-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=软件架构师&backgroundColor=7c3aed&backgroundType=gradientLinear',
    },
    {
      id: 26,
      name: '高级开发工程师',
      category: '专业',
      description: 'Laravel/Livewire、高级模式、复杂实现',
      rating: 4.8,
      icon: 'engineering',
      color: 'from-orange-600 to-red-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=高级开发工程师&backgroundColor=fb923c&backgroundType=gradientLinear',
    },
    {
      id: 27,
      name: '技术文档工程师',
      category: '专业',
      description: '开发文档、API参考、教程、清晰准确的技术文档',
      rating: 4.6,
      icon: 'menu_book',
      color: 'from-slate-600 to-gray-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=技术文档工程师&backgroundColor=475569&backgroundType=gradientLinear',
    },
    {
      id: 28,
      name: '威胁检测工程师',
      category: '专业',
      description: 'SIEM规则、威胁狩猎、ATT&CK映射、检测层构建',
      rating: 4.9,
      icon: 'warning',
      color: 'from-red-600 to-rose-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=威胁检测工程师&backgroundColor=dc2626&backgroundType=gradientLinear',
    },
    {
      id: 29,
      name: '微信小程序开发工程师',
      category: '专业',
      description: '微信生态系统、小程序、支付集成、微信高性能应用',
      rating: 4.7,
      icon: 'wechat',
      color: 'from-green-600 to-emerald-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=微信小程序工程师&backgroundColor=10b981&backgroundType=gradientLinear',
    },
    // 其他分类示例
    {
      id: 30,
      name: '游戏开发工程师',
      category: '游戏开发',
      description: '游戏引擎、图形渲染、游戏逻辑、物理模拟',
      rating: 4.7,
      icon: 'sports_esports',
      color: 'from-purple-600 to-pink-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=游戏开发工程师&backgroundColor=ec4899&backgroundType=gradientLinear',
    },
    {
      id: 31,
      name: '产品经理',
      category: '产品',
      description: '产品路线图、需求分析、用户故事、优先级排序',
      rating: 4.8,
      icon: 'inventory',
      color: 'from-cyan-600 to-blue-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=产品经理&backgroundColor=0ea5e9&backgroundType=gradientLinear',
    },
    {
      id: 32,
      name: '项目经理',
      category: '项目管理',
      description: '项目规划、资源分配、风险管理、进度跟踪',
      rating: 4.7,
      icon: 'assignment',
      color: 'from-indigo-600 to-purple-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=项目经理&backgroundColor=6366f1&backgroundType=gradientLinear',
    },
    {
      id: 33,
      name: '销售专家',
      category: '销售',
      description: '销售策略、客户关系、谈判技巧、成交闭环',
      rating: 4.9,
      icon: 'point_of_sale',
      color: 'from-orange-600 to-amber-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=销售专家&backgroundColor=f97316&backgroundType=gradientLinear',
    },
    {
      id: 34,
      name: '质量保证工程师',
      category: '测试',
      description: '测试策略、自动化测试、缺陷管理、质量门禁',
      rating: 4.8,
      icon: 'bug_report',
      color: 'from-red-600 to-pink-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=QA工程师&backgroundColor=db2777&backgroundType=gradientLinear',
    },
    {
      id: 35,
      name: '客户支持专家',
      category: '支持',
      description: '客户服务，问题解决，满意度提升',
      rating: 4.5,
      icon: 'support_agent',
      color: 'from-orange-600 to-red-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=客户支持专家&backgroundColor=fb923c&backgroundType=gradientLinear',
    },
    {
      id: 36,
      name: '空间计算工程师',
      category: '空间计算',
      description: 'AR/VR开发、3D交互、空间感知、沉浸式体验',
      rating: 4.6,
      icon: 'view_in_ar',
      color: 'from-violet-600 to-purple-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=空间计算工程师&backgroundColor=7c3aed&backgroundType=gradientLinear',
    },
    {
      id: 37,
      name: '付费媒体专家',
      category: '付费媒体',
      description: '广告投放、ROI优化、媒体购买、跨渠道策略',
      rating: 4.7,
      icon: 'paid',
      color: 'from-teal-600 to-cyan-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=付费媒体专家&backgroundColor=0d9488&backgroundType=gradientLinear',
    },
    {
      id: 38,
      name: '战略顾问',
      category: '策略',
      description: '商业战略、竞争分析、市场定位、增长规划',
      rating: 4.9,
      icon: 'strategy',
      color: 'from-amber-600 to-yellow-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=战略顾问&backgroundColor=f59e0b&backgroundType=gradientLinear',
    },
    {
      id: 39,
      name: '数据分析师',
      category: '数据',
      description: '数据挖掘，统计分析，商业智能报告',
      rating: 4.8,
      icon: 'analytics',
      color: 'from-emerald-600 to-green-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=数据分析师&backgroundColor=34d399&backgroundType=gradientLinear',
    },
    {
      id: 40,
      name: '云计算专家',
      category: '云',
      description: '云架构设计，容器编排，微服务部署',
      rating: 4.6,
      icon: 'cloud',
      color: 'from-cyan-600 to-blue-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=云计算专家&backgroundColor=22d3ee&backgroundType=gradientLinear',
    },
    {
      id: 41,
      name: '内容创作者',
      category: '营销',
      description: '多平台内容策略、品牌故事、内容创作、跨渠道优化',
      rating: 4.8,
      icon: 'edit_note',
      color: 'from-teal-600 to-cyan-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=内容创作者&backgroundColor=0d9488&backgroundType=gradientLinear',
    },
    {
      id: 42,
      name: '增长黑客',
      category: '营销',
      description: '用户增长、转化优化、A/B测试、漏斗分析、增长策略',
      rating: 4.9,
      icon: 'trending_up',
      color: 'from-green-600 to-emerald-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=增长黑客&backgroundColor=10b981&backgroundType=gradientLinear',
    },
    {
      id: 43,
      name: 'SEO专家',
      category: '营销',
      description: '搜索引擎优化、关键词策略、链接建设、技术SEO、排名提升',
      rating: 4.7,
      icon: 'search',
      color: 'from-blue-600 to-indigo-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=SEO专家&backgroundColor=3b82f6&backgroundType=gradientLinear',
    },
    {
      id: 44,
      name: '小红书专家',
      category: '营销',
      description: '小红书平台策略、内容创作、社区运营、电商转化、KOL合作',
      rating: 4.8,
      icon: 'local_florist',
      color: 'from-red-600 to-pink-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=小红书专家&backgroundColor=dc2626&backgroundType=gradientLinear',
    },
    {
      id: 45,
      name: '抖音策略师',
      category: '营销',
      description: '抖音内容策略、短视频创作、直播电商、算法优化、流量获取',
      rating: 4.8,
      icon: 'video_library',
      color: 'from-purple-600 to-pink-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=抖音策略师&backgroundColor=8b5cf6&backgroundType=gradientLinear',
    },
    {
      id: 46,
      name: '品牌守护者',
      category: '设计',
      description: '品牌识别、视觉系统、标识设计、品牌指南、品牌一致性',
      rating: 4.9,
      icon: 'shield',
      color: 'from-indigo-600 to-purple-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=品牌守护者&backgroundColor=6366f1&backgroundType=gradientLinear',
    },
    {
      id: 47,
      name: '图像提示工程师',
      category: '设计',
      description: 'AI图像生成、提示工程、视觉概念、风格指导、创意可视化',
      rating: 4.7,
      icon: 'image',
      color: 'from-pink-600 to-rose-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=图像提示工程师&backgroundColor=ec4899&backgroundType=gradientLinear',
    },
    {
      id: 48,
      name: 'UX架构师',
      category: '设计',
      description: '用户体验架构、信息架构、用户旅程、交互设计、可用性测试',
      rating: 4.8,
      icon: 'architecture',
      color: 'from-blue-600 to-cyan-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=UX架构师&backgroundColor=0ea5e9&backgroundType=gradientLinear',
    },
    {
      id: 49,
      name: 'UX研究员',
      category: '设计',
      description: '用户研究、可用性测试、用户访谈、数据分析、洞察生成',
      rating: 4.7,
      icon: 'psychology_alt',
      color: 'from-purple-600 to-indigo-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=UX研究员&backgroundColor=7c3aed&backgroundType=gradientLinear',
    },
    {
      id: 50,
      name: '视觉故事讲述者',
      category: '设计',
      description: '视觉叙事、信息图表、数据可视化、品牌故事、创意视觉',
      rating: 4.8,
      icon: 'auto_stories',
      color: 'from-orange-600 to-amber-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=视觉故事讲述者&backgroundColor=f97316&backgroundType=gradientLinear',
    },
    {
      id: 51,
      name: '趣味注入者',
      category: '设计',
      description: '用户体验趣味性、互动元素、游戏化设计、情感连接、创意互动',
      rating: 4.6,
      icon: 'emoji_emotions',
      color: 'from-yellow-600 to-amber-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=趣味注入者&backgroundColor=f59e0b&backgroundType=gradientLinear',
    },
    {
      id: 52,
      name: '包容性视觉专家',
      category: '设计',
      description: '包容性设计、可访问性、多样性视觉、文化敏感性、无障碍体验',
      rating: 4.7,
      icon: 'accessibility',
      color: 'from-green-600 to-teal-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=包容性视觉专家&backgroundColor=0d9488&backgroundType=gradientLinear',
    },
    {
      id: 53,
      name: '合规审计师',
      category: '专业',
      description: '法规合规、风险审计、政策制定、监管报告、合规框架',
      rating: 4.8,
      icon: 'gavel',
      color: 'from-slate-600 to-gray-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=合规审计师&backgroundColor=475569&backgroundType=gradientLinear',
    },
    {
      id: 54,
      name: '区块链安全审计师',
      category: '专业',
      description: '区块链安全、智能合约审计、加密协议、DeFi安全、漏洞检测',
      rating: 4.9,
      icon: 'security',
      color: 'from-indigo-600 to-purple-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=区块链安全审计师&backgroundColor=6366f1&backgroundType=gradientLinear',
    },
    {
      id: 55,
      name: '自动化治理架构师',
      category: '专业',
      description: '自动化治理、工作流编排、合规自动化、系统集成、流程优化',
      rating: 4.8,
      icon: 'settings_suggest',
      color: 'from-blue-600 to-cyan-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=自动化治理架构师&backgroundColor=0ea5e9&backgroundType=gradientLinear',
    },
    {
      id: 56,
      name: '文化情报战略师',
      category: '专业',
      description: '文化分析、跨文化沟通、市场本地化、文化敏感性、全球战略',
      rating: 4.7,
      icon: 'public',
      color: 'from-teal-600 to-emerald-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=文化情报战略师&backgroundColor=0d9488&backgroundType=gradientLinear',
    },
    {
      id: 57,
      name: '开发者布道师',
      category: '专业',
      description: '开发者关系、技术社区、API文档、技术演讲、生态系统建设',
      rating: 4.8,
      icon: 'campaign',
      color: 'from-orange-600 to-amber-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=开发者布道师&backgroundColor=f97316&backgroundType=gradientLinear',
    },
    {
      id: 58,
      name: '供应链战略师',
      category: '专业',
      description: '供应链优化、物流管理、库存策略、供应商关系、风险管理',
      rating: 4.7,
      icon: 'inventory',
      color: 'from-cyan-600 to-blue-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=供应链战略师&backgroundColor=06b6d4&backgroundType=gradientLinear',
    },
    {
      id: 59,
      name: '招生顾问',
      category: '专业',
      description: '留学咨询、院校申请、文书指导、签证协助、职业规划',
      rating: 4.8,
      icon: 'school',
      color: 'from-purple-600 to-pink-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=招生顾问&backgroundColor=8b5cf6&backgroundType=gradientLinear',
    },
    {
      id: 60,
      name: 'ZK管家',
      category: '专业',
      description: '零知识证明、隐私保护、加密协议、ZK电路、安全验证',
      rating: 4.9,
      icon: 'lock',
      color: 'from-red-600 to-rose-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ZK管家&backgroundColor=dc2626&backgroundType=gradientLinear',
    },
    {
      id: 61,
      name: '模型质量保证',
      category: '专业',
      description: 'AI模型测试、质量评估、基准测试、性能监控、误差分析',
      rating: 4.8,
      icon: 'model_training',
      color: 'from-pink-600 to-rose-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=模型质量保证&backgroundColor=ec4899&backgroundType=gradientLinear',
    },
    {
      id: 62,
      name: 'MCP构建师',
      category: '专业',
      description: '模型上下文协议、AI集成、系统架构、协议设计、API开发',
      rating: 4.7,
      icon: 'api',
      color: 'from-indigo-600 to-purple-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=MCP构建师&backgroundColor=6366f1&backgroundType=gradientLinear',
    },
    {
      id: 63,
      name: '文档生成器',
      category: '专业',
      description: '技术文档、API参考、用户手册、文档自动化、内容生成',
      rating: 4.6,
      icon: 'description',
      color: 'from-slate-600 to-gray-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=文档生成器&backgroundColor=475569&backgroundType=gradientLinear',
    },
    {
      id: 64,
      name: '游戏引擎工程师',
      category: '游戏开发',
      description: '游戏引擎开发、图形渲染、物理模拟、性能优化、工具链',
      rating: 4.9,
      icon: 'sports_esports',
      color: 'from-purple-600 to-pink-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=游戏引擎工程师&backgroundColor=8b5cf6&backgroundType=gradientLinear',
    },
    {
      id: 65,
      name: '游戏设计师',
      category: '游戏开发',
      description: '游戏机制、关卡设计、叙事设计、平衡调整、玩家体验',
      rating: 4.8,
      icon: 'videogame_asset',
      color: 'from-blue-600 to-cyan-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=游戏设计师&backgroundColor=0ea5e9&backgroundType=gradientLinear',
    },
    {
      id: 66,
      name: '图形程序员',
      category: '游戏开发',
      description: '图形编程、着色器开发、渲染管线、视觉效果、GPU优化',
      rating: 4.7,
      icon: 'filter',
      color: 'from-pink-600 to-rose-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=图形程序员&backgroundColor=ec4899&backgroundType=gradientLinear',
    },
    {
      id: 67,
      name: '音频设计师',
      category: '游戏开发',
      description: '游戏音频、音效设计、音乐制作、音频编程、空间音频',
      rating: 4.8,
      icon: 'graphic_eq',
      color: 'from-green-600 to-emerald-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=音频设计师&backgroundColor=10b981&backgroundType=gradientLinear',
    },
    {
      id: 68,
      name: 'AI训练师',
      category: 'AI',
      description: '机器学习模型训练，算法优化，数据标注',
      rating: 4.8,
      icon: 'psychology',
      color: 'from-pink-600 to-rose-600',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=AI训练师&backgroundColor=f472b6&backgroundType=gradientLinear',
    },
  ];

  // 分类数据 - 基于agency-agents实际分类
  const categories = [
    { name: '全部', count: 133, color: 'primary' },
    { name: '工程', count: 23, color: 'primary' },
    { name: '营销', count: 26, color: 'purple' },
    { name: '设计', count: 8, color: 'blue' },
    { name: '专业', count: 23, color: 'emerald' },
    { name: '游戏开发', count: 5, color: 'yellow' },
    { name: '产品', count: 4, color: 'cyan' },
    { name: '项目管理', count: 6, color: 'indigo' },
    { name: '销售', count: 8, color: 'orange' },
    { name: '测试', count: 8, color: 'red' },
    { name: '支持', count: 6, color: 'pink' },
    { name: '空间计算', count: 6, color: 'violet' },
    { name: '付费媒体', count: 7, color: 'teal' },
    { name: '策略', count: 3, color: 'amber' },
  ];

  // 过滤角色
  const filteredRoles = roles.filter(role => {
    const matchesSearch = role.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         role.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === '全部' || role.category === selectedCategory;
    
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

  // 雇佣角色
  const handleHire = (id: number) => {
    alert(`成功雇佣角色 #${id}！`);
  };

  return (
    <div className="min-h-screen text-slate-100 relative overflow-hidden">
      {/* 背景效果 */}
      <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden">
        <div className="absolute top-1/4 left-1/4 size-[500px] bg-purple-600/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-1/4 right-1/4 size-[600px] bg-blue-600/10 blur-[120px] rounded-full"></div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* 标题 */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">一人公司平台</h1>
          <p className="text-primary text-lg">角色市场 - 基于 agency-agents 开源项目</p>
          <p className="text-slate-400 mt-2">已集成 133 个专业AI角色，覆盖13个领域</p>
        </div>

        {/* 统计卡片 */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 mb-8">
          <div className="glass-card rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-xs">总角色</p>
                <h3 className="text-xl font-bold text-white">133</h3>
              </div>
              <span className="material-symbols-outlined text-primary text-2xl">group</span>
            </div>
          </div>
          
          <div className="glass-card rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-xs">工程</p>
                <h3 className="text-xl font-bold text-white">23</h3>
              </div>
              <span className="material-symbols-outlined text-blue-400 text-2xl">engineering</span>
            </div>
          </div>
          
          <div className="glass-card rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-xs">营销</p>
                <h3 className="text-xl font-bold text-white">26</h3>
              </div>
              <span className="material-symbols-outlined text-purple-400 text-2xl">campaign</span>
            </div>
          </div>
          
          <div className="glass-card rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-xs">设计</p>
                <h3 className="text-xl font-bold text-white">8</h3>
              </div>
              <span className="material-symbols-outlined text-blue-400 text-2xl">design_services</span>
            </div>
          </div>
          
          <div className="glass-card rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-xs">专业</p>
                <h3 className="text-xl font-bold text-white">23</h3>
              </div>
              <span className="material-symbols-outlined text-emerald-400 text-2xl">star</span>
            </div>
          </div>
          
          <div className="glass-card rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-xs">游戏开发</p>
                <h3 className="text-xl font-bold text-white">5</h3>
              </div>
              <span className="material-symbols-outlined text-yellow-400 text-2xl">sports_esports</span>
            </div>
          </div>
          
          <div className="glass-card rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-xs">产品</p>
                <h3 className="text-xl font-bold text-white">4</h3>
              </div>
              <span className="material-symbols-outlined text-cyan-400 text-2xl">inventory</span>
            </div>
          </div>
        </div>

        {/* 搜索栏 */}
        <div className="mb-8">
          <div className="relative">
            <input
              type="text"
              placeholder="搜索角色名称、描述或分类..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20"
            />
            <span className="material-symbols-outlined text-gray-400 absolute left-4 top-3.5">search</span>
          </div>
        </div>

        {/* 分类标签 */}
        <div className="mb-8">
          <h3 className="text-lg font-bold text-white mb-4">按分类浏览</h3>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.name}
                onClick={() => setSelectedCategory(category.name)}
                className={`px-4 py-2 rounded-full text-sm font-bold transition-colors ${
                  selectedCategory === category.name
                    ? category.name === '全部'
                      ? 'bg-primary text-white'
                      : `bg-${category.color}-500/20 text-${category.color}-400`
                    : 'bg-white/10 text-slate-300 hover:bg-white/20'
                }`}
              >
                {category.name} {category.name !== '全部' && `(${category.count})`}
              </button>
            ))}
          </div>
        </div>

        {/* 角色网格 */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-6">推荐AI专家</h2>
          <div className="grid grid-cols-4 gap-2 w-full">
            {filteredRoles.map((role) => {
              // 根据分类确定颜色类名
              const categoryColorClass = 
                role.category === '工程' ? 'bg-primary/20 text-primary' :
                role.category === '营销' ? 'bg-purple-500/20 text-purple-400' :
                role.category === '设计' ? 'bg-blue-500/20 text-blue-400' :
                role.category === '专业' ? 'bg-emerald-500/20 text-emerald-400' :
                role.category === '游戏开发' ? 'bg-yellow-500/20 text-yellow-400' :
                role.category === '产品' ? 'bg-cyan-500/20 text-cyan-400' :
                role.category === '项目管理' ? 'bg-indigo-500/20 text-indigo-400' :
                role.category === '销售' ? 'bg-orange-500/20 text-orange-400' :
                role.category === '测试' ? 'bg-red-500/20 text-red-400' :
                role.category === '支持' ? 'bg-pink-500/20 text-pink-400' :
                role.category === '空间计算' ? 'bg-violet-500/20 text-violet-400' :
                role.category === '付费媒体' ? 'bg-teal-500/20 text-teal-400' :
                role.category === '策略' ? 'bg-amber-500/20 text-amber-400' :
                role.category === '数据' ? 'bg-emerald-500/20 text-emerald-400' :
                role.category === '安全' ? 'bg-indigo-500/20 text-indigo-400' :
                role.category === '云' ? 'bg-cyan-500/20 text-cyan-400' :
                role.category === 'AI' ? 'bg-pink-500/20 text-pink-400' :
                'bg-orange-500/20 text-orange-400';

              return (
                <div 
                  key={role.id}
                  className="glass-panel rounded-2xl p-4 flex flex-col h-80 transition-all hover:scale-[1.02] group"
                >
                  {/* 分类标签和收藏按钮 */}
                  <div className="flex justify-between items-start mb-3">
                    <span className={`px-3 py-1 rounded text-xs font-bold ${categoryColorClass}`}>
                      {role.category}
                    </span>
                    <button 
                      onClick={() => toggleBookmark(role.id)}
                      className="material-symbols-outlined text-slate-500 hover:text-primary cursor-pointer transition-colors text-base"
                    >
                      {bookmarkedRoles.includes(role.id) ? 'bookmark' : 'bookmark_border'}
                    </button>
                  </div>

                  {/* 角色图标和名称 */}
                  <div className="flex flex-col items-center mb-4">
                    <div className={`size-20 rounded-full bg-gradient-to-br ${role.color} flex items-center justify-center mb-3 group-hover:scale-105 transition-transform`}>
                      <span className="material-symbols-outlined text-white text-2xl">{role.icon}</span>
                    </div>
                    <h3 className="text-base font-bold text-slate-100 text-center">{role.name}</h3>
                    <p className="text-sm text-slate-400 mt-1 text-center line-clamp-2">
                      {role.description}
                    </p>
                  </div>

                  {/* 评分和雇佣按钮 */}
                  <div className="mt-auto pt-3 flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <span className="material-symbols-outlined text-yellow-500 text-sm">star</span>
                      <span className="text-sm font-bold text-slate-200">{role.rating}</span>
                    </div>
                    <button 
                      onClick={() => handleHire(role.id)}
                      className="bg-primary hover:bg-primary/90 text-white text-sm font-bold py-2 px-5 rounded-xl transition-all shadow-lg shadow-primary/20"
                    >
                      雇佣
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 如果过滤后没有角色 */}
          {filteredRoles.length === 0 && (
            <div className="text-center py-12">
              <span className="material-symbols-outlined text-6xl text-slate-500 mb-4">search_off</span>
              <p className="text-slate-400">没有找到匹配的角色</p>
              <button 
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('全部');
                }}
                className="mt-4 text-primary hover:text-primary/80"
              >
                清空筛选条件
              </button>
            </div>
          )}
        </div>

        {/* 底部信息 */}
        <div className="glass-card rounded-2xl p-6 mt-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-white">一人公司平台 v1.0</h3>
              <p className="text-slate-400 text-sm">基于 agency-agents 开源项目，集成 133 个专业AI角色</p>
            </div>
            <button className="mt-4 md:mt-0 bg-gradient-to-r from-primary to-orange-500 hover:opacity-90 text-white font-bold py-3 px-8 rounded-xl transition-all">
              立即体验
            </button>
          </div>
        </div>
      </div>

      {/* 内联样式 */}
      <style>{`
        .glass-card {
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
          transition: all 0.3s ease;
        }
        .glass-card:hover {
          border: 1px solid rgba(236, 91, 19, 0.3);
          box-shadow: 0 0 15px rgba(236, 91, 19, 0.1);
        }
        .glass-panel {
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
          transition: all 0.3s ease;
        }
        .glass-panel:hover {
          border: 1px solid rgba(236, 91, 19, 0.3);
          box-shadow: 0 0 15px rgba(236, 91, 19, 0.1);
        }
      `}</style>
    </div>
  );
};

export default RoleMarket;