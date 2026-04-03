import React, { useState } from 'react';
import { 
  Search, 
  Filter,
  Zap,
  Download,
  Cloud,
  Workflow as WorkflowIcon,
  BarChart3,
  Users,
  Clock,
  Star,
  ChevronRight
} from 'lucide-react';

const WorkflowMarket: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [bookmarkedWorkflows, setBookmarkedWorkflows] = useState<number[]>([]);

  // 模拟工作流数据
  const workflows = [
    { 
      id: 1, 
      name: '每日社交媒体内容生成', 
      category: '内容创作',
      description: '自动生成并发布每日社交媒体内容，支持多平台同步',
      difficulty: '初级',
      steps: 5,
      users: 1240,
      rating: 4.8,
      color: 'from-blue-500 to-cyan-500',
      icon: Cloud,
    },
    { 
      id: 2, 
      name: '电商数据监控与报告', 
      category: '数据分析',
      description: '监控电商平台数据，生成销售报告和趋势分析',
      difficulty: '中级',
      steps: 8,
      users: 890,
      rating: 4.6,
      color: 'from-purple-500 to-pink-500',
      icon: BarChart3,
    },
    { 
      id: 3, 
      name: '客户服务自动回复', 
      category: '客户支持',
      description: '自动回复常见客户问题，提升客服效率',
      difficulty: '初级',
      steps: 4,
      users: 2100,
      rating: 4.9,
      color: 'from-green-500 to-teal-500',
      icon: Users,
    },
    { 
      id: 4, 
      name: 'AI训练数据预处理', 
      category: 'AI开发',
      description: '自动化数据清洗、标注和预处理流程',
      difficulty: '高级',
      steps: 12,
      users: 560,
      rating: 4.7,
      color: 'from-orange-500 to-red-500',
      icon: Zap,
    },
    { 
      id: 5, 
      name: '财务报告自动生成', 
      category: '财务管理',
      description: '自动收集财务数据，生成标准化财务报表',
      difficulty: '中级',
      steps: 7,
      users: 730,
      rating: 4.5,
      color: 'from-indigo-500 to-blue-500',
      icon: BarChart3,
    },
    { 
      id: 6, 
      name: '项目进度自动跟踪', 
      category: '项目管理',
      description: '自动跟踪项目进度，生成状态报告和预警',
      difficulty: '中级',
      steps: 6,
      users: 980,
      rating: 4.4,
      color: 'from-emerald-500 to-green-500',
      icon: Clock,
    },
  ];

  const categories = [
    { id: 'all', label: '全部', count: workflows.length },
    { id: '内容创作', label: '内容创作', count: 1 },
    { id: '数据分析', label: '数据分析', count: 1 },
    { id: '客户支持', label: '客户支持', count: 1 },
    { id: 'AI开发', label: 'AI开发', count: 1 },
    { id: '财务管理', label: '财务管理', count: 1 },
    { id: '项目管理', label: '项目管理', count: 1 },
  ];

  const filteredWorkflows = workflows.filter(wf => {
    const matchesSearch = wf.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         wf.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === 'all' || wf.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const toggleBookmark = (id: number) => {
    if (bookmarkedWorkflows.includes(id)) {
      setBookmarkedWorkflows(bookmarkedWorkflows.filter(workflowId => workflowId !== id));
    } else {
      setBookmarkedWorkflows([...bookmarkedWorkflows, id]);
    }
  };

  const handleInstall = (id: number) => {
    alert(`安装工作流 #${id} 成功！`);
  };

  // 统计数据
  const stats = [
    { label: '总工作流数', value: '142', icon: WorkflowIcon, color: 'text-orange-400' },
    { label: '总安装次数', value: '24.8K', icon: Download, color: 'text-green-400' },
    { label: '平均评分', value: '4.7', icon: Star, color: 'text-yellow-400' },
    { label: '活跃用户', value: '8.4K', icon: Users, color: 'text-blue-400' },
  ];

  return (
    <div className="min-h-screen galaxy-bg text-white relative overflow-hidden">
      {/* 粒子背景效果 */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {Array.from({ length: 40 }).map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 4 + 1}px`,
              height: `${Math.random() * 4 + 1}px`,
              animation: `particle-float ${Math.random() * 10 + 5}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`,
              background: `radial-gradient(circle, rgba(236, 91, 19, 0.4) 0%, transparent 70%)`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 py-8 relative z-10">
        {/* 标题和搜索栏 */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2 bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
                工作流市场
              </h1>
              <p className="text-gray-300">
                发现和安装自动化工作流，提升工作效率
              </p>
            </div>
            <div className="mt-4 md:mt-0 flex items-center space-x-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="搜索工作流..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 pr-4 py-3 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-orange-500/50 focus:ring-2 focus:ring-orange-500/20 w-full md:w-64"
                />
                <Search className="absolute left-4 top-3.5 text-gray-400" size={20} />
              </div>
              <button className="px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl font-bold hover:from-orange-600 hover:to-red-600 transition-all duration-300 hover:scale-105 flex items-center space-x-2">
                <Download size={20} />
                <span>发布工作流</span>
              </button>
            </div>
          </div>

          {/* 统计卡片 */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div 
                  key={stat.label}
                  className="galaxy-card rounded-2xl p-6 hover-lift transition-all duration-300"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-400 text-sm">{stat.label}</p>
                      <h3 className="text-3xl font-bold text-white">{stat.value}</h3>
                    </div>
                    <Icon className={`text-4xl ${stat.color}`} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* 分类标签 */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-white">按分类浏览</h3>
              <button className="text-sm text-orange-400 hover:text-orange-300 transition-colors flex items-center">
                <Filter size={16} className="mr-2" />
                筛选
              </button>
            </div>
            
            <div className="flex flex-wrap gap-3">
              {categories.map(category => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 rounded-xl transition-all duration-300 flex items-center space-x-2 ${
                    selectedCategory === category.id
                      ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white'
                      : 'bg-white/10 text-slate-300 hover:bg-white/20'
                  }`}
                >
                  <span>{category.label}</span>
                  <span className="text-xs bg-white/20 px-2 py-1 rounded-full">
                    {category.count}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* 工作流网格 */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">推荐工作流</h2>
              <div className="text-sm text-slate-400">
                显示 {filteredWorkflows.length} 个工作流中的 {Math.min(filteredWorkflows.length, 6)} 个
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredWorkflows.map(workflow => {
                const Icon = workflow.icon;
                return (
                  <div 
                    key={workflow.id}
                    className="galaxy-card rounded-2xl p-6 flex flex-col transition-all duration-500 hover-lift group"
                  >
                    {/* 分类标签和收藏按钮 */}
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center space-x-2">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                          workflow.difficulty === '初级' ? 'bg-green-500/20 text-green-400' :
                          workflow.difficulty === '中级' ? 'bg-yellow-500/20 text-yellow-400' :
                          'bg-red-500/20 text-red-400'
                        }`}>
                          {workflow.difficulty}
                        </span>
                        <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/10 text-slate-300">
                          {workflow.category}
                        </span>
                      </div>
                      <button 
                        onClick={() => toggleBookmark(workflow.id)}
                        className="p-1 hover:scale-110 transition-transform"
                      >
                        <Star 
                          size={20} 
                          className={
                            bookmarkedWorkflows.includes(workflow.id)
                              ? 'text-yellow-500 fill-yellow-500'
                              : 'text-slate-500 hover:text-yellow-500'
                          } 
                        />
                      </button>
                    </div>

                    {/* 工作流图标和名称 */}
                    <div className="flex flex-col items-center mb-5">
                      <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${workflow.color} flex items-center justify-center mb-4 animate-float`}>
                        <Icon size={32} className="text-white" />
                      </div>
                      <h3 className="text-lg font-bold text-white text-center group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-orange-400 group-hover:to-red-400 group-hover:bg-clip-text transition-all duration-300">
                        {workflow.name}
                      </h3>
                      <p className="text-slate-400 text-sm text-center mt-2 line-clamp-2">
                        {workflow.description}
                      </p>
                    </div>

                    {/* 统计信息和安装按钮 */}
                    <div className="mt-auto pt-4 border-t border-white/10">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-4 text-sm">
                          <div className="flex items-center space-x-1">
                            <Clock size={14} className="text-slate-400" />
                            <span className="text-slate-300">{workflow.steps}步</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Users size={14} className="text-slate-400" />
                            <span className="text-slate-300">{workflow.users.toLocaleString()}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Star size={14} className="text-yellow-500 fill-yellow-500" />
                            <span className="text-slate-300">{workflow.rating}</span>
                          </div>
                        </div>
                      </div>
                      
                      <button 
                        onClick={() => handleInstall(workflow.id)}
                        className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white text-sm font-bold py-3 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-orange-500/30 flex items-center justify-center"
                      >
                        <Download size={18} className="mr-2" />
                        安装工作流
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* 查看更多 */}
            {filteredWorkflows.length > 6 && (
              <div className="mt-8 text-center">
                <button className="inline-flex items-center px-6 py-3 bg-white/10 hover:bg-white/20 rounded-2xl text-slate-300 hover:text-white transition-all duration-300 group">
                  <span>查看全部 {filteredWorkflows.length} 个工作流</span>
                  <ChevronRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            )}
          </div>

          {/* 底部信息 */}
          <div className="galaxy-card rounded-2xl p-6 mt-8">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-white mb-2">🚀 开始自动化你的工作</h3>
                <p className="text-slate-400">
                  安装工作流后，可以在"控制面板"页面管理和运行你的自动化流程
                </p>
              </div>
              <button className="mt-4 md:mt-0 px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 rounded-xl font-bold transition-all duration-300 hover:scale-105 flex items-center">
                <Zap size={18} className="mr-2" />
                查看我的工作流
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkflowMarket;