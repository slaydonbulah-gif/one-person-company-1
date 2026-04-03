import React, { useState } from 'react'
import { 
  BookOpen, 
  Search, 
  Filter, 
  Download,
  Star,
  Users,
  Globe,
  Lock,
  Database,
  Zap,
  TrendingUp,
  Shield,
  BookMarked,
  ExternalLink,
  CheckCircle
} from 'lucide-react'

const KnowledgeMarket: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [sortBy, setSortBy] = useState<'popular' | 'recent' | 'rating'>('popular')

  // 模拟知识库市场数据
  const knowledgeProducts = [
    { 
      id: 1, 
      title: '金融行业数据库', 
      provider: 'First Data Inc.', 
      description: '包含全球金融机构、股票数据、宏观经济指标',
      category: '金融',
      rating: 4.9,
      downloads: '12.4K',
      price: '免费',
      featured: true,
      verified: true,
      tags: ['实时数据', 'API', '金融机构']
    },
    { 
      id: 2, 
      title: '医疗研究文献库', 
      provider: 'PubMed Central', 
      description: '超过3000万篇医学研究论文全文',
      category: '医疗',
      rating: 4.8,
      downloads: '8.7K',
      price: '免费',
      featured: false,
      verified: true,
      tags: ['学术', '研究', '医学']
    },
    { 
      id: 3, 
      title: '法律条文数据库', 
      provider: 'LegalAI', 
      description: '各国法律法规、案例判决文书',
      category: '法律',
      rating: 4.7,
      downloads: '5.2K',
      price: '$99/月',
      featured: true,
      verified: true,
      tags: ['法律', '案例', '法规']
    },
    { 
      id: 4, 
      title: '科技专利库', 
      provider: 'PatentBase', 
      description: '全球科技专利数据库，包含技术细节',
      category: '科技',
      rating: 4.6,
      downloads: '3.9K',
      price: '$149/月',
      featured: false,
      verified: true,
      tags: ['专利', '技术', '创新']
    },
    { 
      id: 5, 
      title: '电商产品数据库', 
      provider: 'ShopData', 
      description: '百万级电商产品信息、价格、评论',
      category: '电商',
      rating: 4.5,
      downloads: '7.1K',
      price: '$79/月',
      featured: false,
      verified: true,
      tags: ['电商', '产品', '价格']
    },
    { 
      id: 6, 
      title: '学术论文库', 
      provider: 'AcademicAI', 
      description: '各学科学术论文、引用网络',
      category: '学术',
      rating: 4.8,
      downloads: '9.3K',
      price: '免费',
      featured: true,
      verified: true,
      tags: ['学术', '论文', '引用']
    },
    { 
      id: 7, 
      title: '新闻媒体库', 
      provider: 'MediaMonitor', 
      description: '全球新闻媒体实时报道、情感分析',
      category: '媒体',
      rating: 4.4,
      downloads: '6.2K',
      price: '$129/月',
      featured: false,
      verified: true,
      tags: ['新闻', '媒体', '实时']
    },
    { 
      id: 8, 
      title: '社交媒体数据库', 
      provider: 'SocialInsight', 
      description: '社交媒体趋势、用户行为分析',
      category: '社交',
      rating: 4.7,
      downloads: '4.8K',
      price: '$199/月',
      featured: false,
      verified: true,
      tags: ['社交', '趋势', '用户']
    },
  ]

  const categories = [
    { id: 'all', label: '全部', count: 8, color: 'from-blue-500 to-cyan-500' },
    { id: '金融', label: '金融', count: 1, color: 'from-green-500 to-emerald-500' },
    { id: '医疗', label: '医疗', count: 1, color: 'from-red-500 to-pink-500' },
    { id: '法律', label: '法律', count: 1, color: 'from-purple-500 to-violet-500' },
    { id: '科技', label: '科技', count: 1, color: 'from-orange-500 to-amber-500' },
    { id: '电商', label: '电商', count: 1, color: 'from-yellow-500 to-lime-500' },
    { id: '学术', label: '学术', count: 1, color: 'from-indigo-500 to-blue-500' },
    { id: '媒体', label: '媒体', count: 1, color: 'from-pink-500 to-rose-500' },
  ]

  const filteredProducts = knowledgeProducts.filter(product => {
    const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.category.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesCategory = !selectedCategory || selectedCategory === 'all' || product.category === selectedCategory
    
    return matchesSearch && matchesCategory
  })

  // 排序
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'popular') return parseInt(b.downloads) - parseInt(a.downloads)
    if (sortBy === 'rating') return b.rating - a.rating
    return 0 // recent 保持原顺序
  })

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
              background: `radial-gradient(circle, rgba(91, 19, 236, 0.4) 0%, transparent 70%)`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 py-8 relative z-10">
        {/* 标题和搜索栏 */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2 bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
                知识库市场
              </h1>
              <p className="text-gray-300">
                连接外部权威数据源，让你的AI更懂世界
              </p>
            </div>
            <div className="mt-4 md:mt-0 flex items-center space-x-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="搜索知识库..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 pr-4 py-3 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/20 w-full md:w-64"
                />
                <Search className="absolute left-4 top-3.5 text-gray-400" size={20} />
              </div>
              <div className="flex items-center space-x-2">
                <select 
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="px-4 py-3 rounded-2xl bg-white/10 border border-white/20 text-white focus:outline-none focus:border-purple-500/50"
                >
                  <option value="popular">最受欢迎</option>
                  <option value="recent">最新上架</option>
                  <option value="rating">最高评分</option>
                </select>
              </div>
            </div>
          </div>

          {/* 统计数据 */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm text-gray-400">知识库总数</p>
                <BookOpen size={20} className="text-purple-400" />
              </div>
              <p className="text-2xl font-bold">142</p>
              <div className="flex items-center space-x-2 mt-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <p className="text-sm text-green-400">本周新增8个</p>
              </div>
            </div>
            
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm text-gray-400">免费资源</p>
                <Globe size={20} className="text-green-400" />
              </div>
              <p className="text-2xl font-bold">63</p>
              <p className="text-xs text-gray-400 mt-2">占比44%</p>
            </div>
            
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm text-gray-400">总下载量</p>
                <Download size={20} className="text-blue-400" />
              </div>
              <p className="text-2xl font-bold">58.6K</p>
              <div className="w-full bg-gray-700 rounded-full h-2 mt-2">
                <div 
                  className="bg-gradient-to-r from-blue-500 to-cyan-400 h-2 rounded-full animate-pulse"
                  style={{ width: '78%' }}
                />
              </div>
            </div>
            
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm text-gray-400">平均评分</p>
                <Star size={20} className="text-yellow-400" />
              </div>
              <p className="text-2xl font-bold">4.7</p>
              <div className="flex items-center space-x-1 mt-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} size={14} className="text-yellow-400 fill-yellow-400" />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 分类筛选 */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">🏷️ 按分类浏览</h2>
            <Filter size={20} className="text-gray-400" />
          </div>
          <div className="flex flex-wrap gap-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id === selectedCategory ? null : cat.id)}
                className={`px-6 py-3 rounded-2xl flex items-center space-x-3 transition-all duration-300 relative overflow-hidden group ${
                  selectedCategory === cat.id
                    ? 'border-2 border-white/50'
                    : 'border border-white/10 hover:border-white/30'
                }`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-10 group-hover:opacity-20 transition-opacity duration-300 ${selectedCategory === cat.id ? 'opacity-20' : ''}`} />
                <span className="relative z-10">{cat.label}</span>
                <span className="relative z-10 text-xs px-2 py-1 bg-white/20 rounded-full">{cat.count}</span>
              </button>
            ))}
          </div>
        </div>

        {/* 特色推荐 */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">🔥 特色推荐</h2>
            <Zap size={24} className="text-yellow-400 animate-pulse" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {knowledgeProducts.filter(p => p.featured).map((product) => (
              <div 
                key={product.id}
                className="rounded-3xl galaxy-card border-2 border-purple-500/30 p-6 relative overflow-hidden group hover-lift"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full -translate-y-16 translate-x-16 blur-2xl group-hover:scale-125 transition-transform duration-1000" />
                
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="text-xl font-bold">{product.title}</h3>
                        {product.verified && (
                          <CheckCircle size={18} className="text-green-400" />
                        )}
                        {product.featured && (
                          <span className="px-2 py-1 bg-gradient-to-r from-yellow-500 to-orange-500 text-xs rounded-full">
                            推荐
                          </span>
                        )}
                      </div>
                      <p className="text-gray-300 text-sm mb-4">{product.description}</p>
                    </div>
                    <div className={`px-4 py-2 rounded-xl ${
                      product.price === '免费' 
                        ? 'bg-green-500/20 border border-green-500/30' 
                        : 'bg-purple-500/20 border border-purple-500/30'
                    }`}>
                      <p className="font-bold">{product.price}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2">
                        <Users size={16} className="text-gray-400" />
                        <span className="text-sm text-gray-300">{product.provider}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Star size={16} className="text-yellow-400 fill-yellow-400" />
                        <span className="text-sm">{product.rating}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Download size={16} className="text-blue-400" />
                        <span className="text-sm">{product.downloads}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="px-3 py-1 bg-white/10 rounded-full text-sm">
                        {product.category}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {product.tags.map((tag, idx) => (
                      <span key={idx} className="px-3 py-1 bg-white/10 rounded-full text-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <button className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl font-bold hover:from-purple-600 hover:to-pink-600 transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-2">
                      <Database size={20} />
                      <span>立即连接</span>
                    </button>
                    <button className="px-6 py-3 bg-white/10 rounded-2xl font-bold hover:bg-white/20 transition-all duration-300 hover:scale-105 flex items-center space-x-2">
                      <ExternalLink size={20} />
                      <span>预览</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 全部知识库 */}
        <div className="rounded-3xl galaxy-card border border-white/20 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">📚 全部知识库</h2>
            <div className="text-sm text-gray-400">
              共 {filteredProducts.length} 个结果
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {sortedProducts.map((product) => (
              <div 
                key={product.id}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 hover:border-purple-500/50 transition-all duration-500 hover-lift group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-20 h-20 opacity-20 group-hover:opacity-40 transition-opacity duration-500">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/30 to-pink-500/30 rounded-full blur-2xl"></div>
                </div>
                
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center mb-3">
                      <BookMarked size={24} className="text-purple-400" />
                    </div>
                    {product.verified && (
                      <CheckCircle size={18} className="text-green-400" />
                    )}
                  </div>
                  
                  <h3 className="font-bold text-lg mb-2">{product.title}</h3>
                  <p className="text-sm text-gray-300 mb-4 line-clamp-2">{product.description}</p>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <Users size={14} className="text-gray-400" />
                      <span className="text-xs text-gray-400">{product.provider}</span>
                    </div>
                    <span className="px-2 py-1 bg-white/10 rounded text-xs">
                      {product.category}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <Star size={14} className="text-yellow-400 fill-yellow-400" />
                      <span className="text-sm">{product.rating}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Download size={14} className="text-blue-400" />
                      <span className="text-sm">{product.downloads}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className={`px-3 py-1 rounded-lg ${
                      product.price === '免费' 
                        ? 'bg-green-500/20 text-green-400' 
                        : 'bg-purple-500/20 text-purple-400'
                    }`}>
                      {product.price}
                    </div>
                    <button className="px-4 py-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors text-sm">
                      查看详情
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 市场说明 */}
        <div className="mt-8 rounded-3xl galaxy-card border border-white/20 p-8">
          <div className="flex items-start space-x-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
              <Shield size={28} />
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-4">🔒 安全与隐私保障</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-4 rounded-xl bg-white/5">
                  <div className="flex items-center space-x-3 mb-3">
                    <Lock size={20} className="text-green-400" />
                    <span className="font-bold">数据加密</span>
                  </div>
                  <p className="text-sm text-gray-300">所有数据传输和存储都经过端到端加密</p>
                </div>
                <div className="p-4 rounded-xl bg-white/5">
                  <div className="flex items-center space-x-3 mb-3">
                    <Shield size={20} className="text-blue-400" />
                    <span className="font-bold">权限控制</span>
                  </div>
                  <p className="text-sm text-gray-300">精细的访问权限控制，保护敏感数据</p>
                </div>
                <div className="p-4 rounded-xl bg-white/5">
                  <div className="flex items-center space-x-3 mb-3">
                    <TrendingUp size={20} className="text-purple-400" />
                    <span className="font-bold">合规认证</span>
                  </div>
                  <p className="text-sm text-gray-300">符合GDPR等国际数据保护标准</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default KnowledgeMarket