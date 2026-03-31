import React, { useState } from 'react'
import { 
  Database, 
  Search, 
  Filter, 
  Upload,
  Download,
  Trash2,
  BookOpen,
  FileText,
  Calendar,
  Lock,
  Globe,
  Cloud,
  HardDrive
} from 'lucide-react'

const KnowledgeBase: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  // const [uploadProgress, setUploadProgress] = useState(0)  // 文件上传进度状态（当前未使用）

  // 模拟知识库数据
  const knowledgeItems = [
    { id: 1, title: '公司产品文档', type: '文档', size: '2.4 MB', tags: ['产品', '文档', '内部'], date: '2026-03-10', protected: true },
    { id: 2, title: '客户案例分析', type: 'PDF', size: '4.1 MB', tags: ['客户', '案例', '营销'], date: '2026-03-09', protected: false },
    { id: 3, title: '技术架构图', type: '图片', size: '3.2 MB', tags: ['技术', '架构', '设计'], date: '2026-03-08', protected: true },
    { id: 4, title: '市场研究报告', type: '文档', size: '5.7 MB', tags: ['市场', '研究', '分析'], date: '2026-03-07', protected: false },
    { id: 5, title: '团队会议纪要', type: '文档', size: '1.8 MB', tags: ['会议', '团队', '管理'], date: '2026-03-06', protected: true },
    { id: 6, title: '代码规范指南', type: 'Markdown', size: '0.9 MB', tags: ['开发', '规范', '技术'], date: '2026-03-05', protected: false },
    { id: 7, title: 'API接口文档', type: '文档', size: '3.5 MB', tags: ['API', '技术', '开发'], date: '2026-03-04', protected: true },
    { id: 8, title: '品牌设计素材', type: '压缩包', size: '18.2 MB', tags: ['设计', '品牌', '素材'], date: '2026-03-03', protected: false },
  ]

  const categories = [
    { id: 'all', label: '全部', count: 8, icon: Database },
    { id: 'document', label: '文档', count: 4, icon: FileText },
    { id: 'pdf', label: 'PDF', count: 1, icon: BookOpen },
    { id: 'image', label: '图片', count: 1, icon: HardDrive },
    { id: 'code', label: '代码', count: 1, icon: Cloud },
  ]

  // 文件上传处理函数 (当前未使用)
  // const handleUpload = () => {
  //   // 模拟上传进度
  //   let progress = 0
  //   const interval = setInterval(() => {
  //     progress += 10
  //     setUploadProgress(progress)
  //     if (progress >= 100) {
  //       clearInterval(interval)
  //     }
  //   }, 200)
  // }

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
              background: `radial-gradient(circle, rgba(19, 236, 91, 0.4) 0%, transparent 70%)`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 py-8 relative z-10">
        {/* 标题和搜索栏 */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2 bg-gradient-to-r from-green-500 to-teal-500 bg-clip-text text-transparent">
                本地知识库
              </h1>
              <p className="text-gray-300">
                管理你的私有知识资产，打造懂行的AI
              </p>
            </div>
            <div className="mt-4 md:mt-0 flex items-center space-x-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="搜索知识库..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 pr-4 py-3 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-green-500/50 focus:ring-2 focus:ring-green-500/20 w-full md:w-64"
                />
                <Search className="absolute left-4 top-3.5 text-gray-400" size={20} />
              </div>
              <button className="px-6 py-3 bg-gradient-to-r from-green-500 to-teal-500 rounded-2xl font-bold hover:from-green-600 hover:to-teal-600 transition-all duration-300 hover:scale-105 flex items-center space-x-2">
                <Upload size={20} />
                <span>上传文件</span>
              </button>
            </div>
          </div>

          {/* 存储统计 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm text-gray-400">总存储</p>
                <Database size={20} className="text-green-400" />
              </div>
              <p className="text-2xl font-bold">39.8 GB</p>
              <div className="w-full bg-gray-700 rounded-full h-2 mt-2">
                <div 
                  className="bg-gradient-to-r from-green-500 to-teal-400 h-2 rounded-full animate-pulse"
                  style={{ width: '65%' }}
                />
              </div>
              <p className="text-xs text-gray-400 mt-2">已用65% • 剩余13.9 GB</p>
            </div>
            
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm text-gray-400">文件数量</p>
                <FileText size={20} className="text-blue-400" />
              </div>
              <p className="text-2xl font-bold">847</p>
              <div className="flex items-center space-x-2 mt-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <p className="text-sm text-green-400">本周新增24个</p>
              </div>
            </div>
            
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm text-gray-400">AI训练进度</p>
                <Cloud size={20} className="text-purple-400" />
              </div>
              <p className="text-2xl font-bold">78%</p>
              <div className="w-full bg-gray-700 rounded-full h-2 mt-2">
                <div 
                  className="bg-gradient-to-r from-purple-500 to-pink-400 h-2 rounded-full animate-pulse"
                  style={{ width: '78%' }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* 分类筛选 */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">📁 分类浏览</h2>
            <Filter size={20} className="text-gray-400" />
          </div>
          <div className="flex flex-wrap gap-4">
            {categories.map((cat) => {
              const Icon = cat.icon
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id === selectedCategory ? null : cat.id)}
                  className={`px-6 py-3 rounded-2xl flex items-center space-x-3 transition-all duration-300 ${
                    selectedCategory === cat.id
                      ? 'bg-gradient-to-r from-green-500/40 to-teal-500/40 border-2 border-green-500/50'
                      : 'bg-white/5 border border-white/10 hover:bg-white/10'
                  }`}
                >
                  <Icon size={20} />
                  <span>{cat.label}</span>
                  <span className="text-xs px-2 py-1 bg-white/20 rounded-full">{cat.count}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* 文件列表 */}
        <div className="rounded-3xl galaxy-card border border-white/20 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">📚 知识库内容</h2>
            <div className="flex items-center space-x-4">
              <button className="px-4 py-2 rounded-xl bg-white/10 border border-white/20 hover:bg-white/20 transition-all duration-300 flex items-center space-x-2">
                <Download size={16} />
                <span>批量下载</span>
              </button>
              <button className="px-4 py-2 rounded-xl bg-red-500/20 border border-red-500/30 hover:bg-red-500/30 transition-all duration-300 flex items-center space-x-2">
                <Trash2 size={16} />
                <span>批量删除</span>
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-gray-400 border-b border-white/10">
                  <th className="pb-4 px-4">文件名称</th>
                  <th className="pb-4 px-4">类型</th>
                  <th className="pb-4 px-4">大小</th>
                  <th className="pb-4 px-4">标签</th>
                  <th className="pb-4 px-4">日期</th>
                  <th className="pb-4 px-4">保护</th>
                  <th className="pb-4 px-4">操作</th>
                </tr>
              </thead>
              <tbody>
                {knowledgeItems.map((item) => (
                  <tr key={item.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500/20 to-teal-500/20 flex items-center justify-center">
                          {item.type === '文档' && <FileText size={20} className="text-green-400" />}
                          {item.type === 'PDF' && <BookOpen size={20} className="text-red-400" />}
                          {item.type === '图片' && <HardDrive size={20} className="text-blue-400" />}
                          {item.type === 'Markdown' && <FileText size={20} className="text-purple-400" />}
                          {item.type === '压缩包' && <Download size={20} className="text-orange-400" />}
                        </div>
                        <div>
                          <p className="font-medium">{item.title}</p>
                          <p className="text-xs text-gray-400">ID: {item.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="px-3 py-1 rounded-full bg-white/10 text-sm">{item.type}</span>
                    </td>
                    <td className="py-4 px-4">{item.size}</td>
                    <td className="py-4 px-4">
                      <div className="flex flex-wrap gap-2">
                        {item.tags.map((tag, idx) => (
                          <span key={idx} className="px-2 py-1 bg-white/10 rounded text-xs">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-2">
                        <Calendar size={14} className="text-gray-400" />
                        <span className="text-sm">{item.date}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      {item.protected ? (
                        <div className="flex items-center space-x-2 text-green-400">
                          <Lock size={16} />
                          <span>已保护</span>
                        </div>
                      ) : (
                        <div className="flex items-center space-x-2 text-gray-400">
                          <Globe size={16} />
                          <span>公开</span>
                        </div>
                      )}
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-2">
                        <button className="px-3 py-1 rounded-lg bg-green-500/20 hover:bg-green-500/30 transition-colors text-sm">
                          查看
                        </button>
                        <button className="px-3 py-1 rounded-lg bg-blue-500/20 hover:bg-blue-500/30 transition-colors text-sm">
                          训练AI
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 上传区域 */}
        {uploadProgress > 0 && uploadProgress < 100 && (
          <div className="fixed bottom-6 right-6 w-96 rounded-3xl galaxy-card border border-white/20 p-6 shadow-2xl">
            <h3 className="text-lg font-bold mb-4">📤 上传进度</h3>
            <div className="w-full bg-gray-700 rounded-full h-3 mb-2">
              <div 
                className="bg-gradient-to-r from-green-500 to-teal-400 h-3 rounded-full transition-all duration-300"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
            <div className="flex justify-between text-sm text-gray-300">
              <span>{uploadProgress}% 完成</span>
              <span>剩余时间: {Math.round((100 - uploadProgress) / 10)}秒</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default KnowledgeBase