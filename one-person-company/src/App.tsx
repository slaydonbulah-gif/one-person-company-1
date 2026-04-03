import { useState, useEffect, useRef } from 'react'
import { 
  Users, 
  Workflow, 
  MessageSquare,
  Settings,
  Menu,
  X,
  Sparkles,
  Zap,
  Rocket,
  Cpu,
  Palette,
  Code,
  Cloud,
  Shield,
  TrendingUp,
  Download,
  Plus,
  BookOpen,
  Database,
  Building,
  BarChart3
} from 'lucide-react'
import './App.css'
import MyCompany from './pages/MyCompany'
import Dashboard from './pages/Dashboard'
import WorkflowMarket from './pages/WorkflowMarket'
import KnowledgeMarket from './pages/KnowledgeMarket'
import KnowledgeBase from './pages/KnowledgeBase'
import ControlPanel from './pages/ControlPanel'
import ChatPage from './pages/ChatPage'

// 模拟数据
const navigationItems = [
  { id: 'agents', label: '角色市场', icon: Users, active: true },
  { id: 'my-company', label: '我的公司', icon: Building, active: false },
  { id: 'local-knowledge', label: '本地知识库', icon: Database, active: false },
  { id: 'control-panel', label: '控制面板', icon: BarChart3, active: false },
  { id: 'knowledge-market', label: '知识库市场', icon: BookOpen, active: false },
  { id: 'workflows', label: '工作流市场', icon: Workflow, active: false },
  { id: 'chat', label: '对话', icon: MessageSquare, active: false },
  { id: 'settings', label: '设置', icon: Settings, active: false },
]

const featuredAgents = [
  { id: 1, name: '前端开发专家', category: '工程', stars: 4.9, description: 'React + TypeScript专家', color: 'from-blue-500 to-cyan-400 via-blue-400', icon: Code, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=前端开发专家&backgroundColor=65c9ff&backgroundType=gradientLinear' },
  { id: 2, name: 'UI/UX设计师', category: '设计', stars: 4.8, description: '现代化界面设计', color: 'from-purple-500 to-pink-500 via-purple-400', icon: Palette, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=UIUX设计师&backgroundColor=d99cf9&backgroundType=gradientLinear' },
  { id: 3, name: '内容创作专家', category: '营销', stars: 4.7, description: '文案与内容策略', color: 'from-green-500 to-teal-400 via-emerald-400', icon: TrendingUp, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=内容创作专家&backgroundColor=34d399&backgroundType=gradientLinear' },
  { id: 4, name: '项目管理专家', category: '管理', stars: 4.9, description: '敏捷开发与团队协作', color: 'from-orange-500 to-red-500 via-orange-400', icon: Cloud, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=项目管理专家&backgroundColor=fb923c&backgroundType=gradientLinear' },
  { id: 5, name: '安全工程师', category: '安全', stars: 4.9, description: '系统安全与加密', color: 'from-indigo-500 to-blue-500 via-indigo-400', icon: Shield, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=安全工程师&backgroundColor=818cf8&backgroundType=gradientLinear' },
  { id: 6, name: 'AI训练师', category: 'AI', stars: 4.8, description: '机器学习模型训练', color: 'from-pink-500 to-rose-500 via-pink-400', icon: Cpu, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=AI训练师&backgroundColor=f472b6&backgroundType=gradientLinear' },
]

// 粒子系统组件
const Particles = () => {
  const particles = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 4 + 1,
    duration: Math.random() * 10 + 5,
    delay: Math.random() * 5,
  }))

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animation: `particle-float ${p.duration}s ease-in-out infinite`,
            animationDelay: `${p.delay}s`,
            background: `radial-gradient(circle, rgba(236, 91, 19, 0.6) 0%, transparent 70%)`,
          }}
        />
      ))}
    </div>
  )
}



function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeNav, setActiveNav] = useState('my-company')
  const [glowIntensity, setGlowIntensity] = useState(1)
  const [currentPage, setCurrentPage] = useState('my-company')
  const animationRef = useRef<number>()

  // 动态调整发光强度
  useEffect(() => {
    const updateGlow = () => {
      const time = Date.now() / 1000
      const intensity = 0.5 + Math.sin(time) * 0.3
      setGlowIntensity(intensity)
    }

    animationRef.current = requestAnimationFrame(function animate() {
      updateGlow()
      animationRef.current = requestAnimationFrame(animate)
    })

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [])

  // 监听URL hash变化，同步currentPage状态
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.substring(1) // 去掉#号
      // 特殊处理：agents在MyCompany组件内部处理
      if (hash === 'agents') {
        setCurrentPage('my-company')
        setActiveNav('agents')
      } else if (hash && ['control-panel', 'local-knowledge', 'knowledge-market', 'workflows', 'chat', 'settings'].includes(hash)) {
        setCurrentPage(hash)
        setActiveNav(hash)
      } else if (hash === 'my-company' || hash === '') {
        // 如果hash是my-company或空，回到我的公司页面
        setCurrentPage('my-company')
        setActiveNav('my-company')
      }
    }

    // 初始执行一次
    handleHashChange()

    // 监听hash变化
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  return (
    <div className="min-h-screen bg-nebula text-white relative overflow-hidden">
      {/* 粒子效果 */}
      <Particles />
      
      {/* 动态发光背景 - 基于紫色设计 */}
      <div 
        className="absolute inset-0 z-0 opacity-20"
        style={{
          background: `radial-gradient(circle at ${50 + Math.sin(Date.now()/2000)*10}% ${50 + Math.cos(Date.now()/2000)*10}%, rgba(76, 29, 149, ${glowIntensity * 0.15}) 0%, transparent 50%)`,
          transition: 'background 0.5s ease',
        }}
      />

      <div className="flex relative z-10">
        {/* 侧边栏 - 桌面版 */}
        <aside className="hidden lg:flex w-56 flex-col border-r border-white/20 bg-black/30 strong-glass">
          <div className="p-6">
            <nav className="space-y-2">
              {navigationItems.map((item) => {
                const Icon = item.icon
                return (
                  <button
                    key={item.id}
                    onClick={() => { setActiveNav(item.id); setCurrentPage(item.id); }}
                    className={`w-full flex items-center space-x-4 px-5 py-4 rounded-2xl transition-all duration-500 hover-lift group ${
                      activeNav === item.id
                        ? 'bg-gradient-to-r from-primary/40 to-primary-dark/40 text-white shadow-2xl shadow-primary/30'
                        : 'text-gray-400 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <Icon size={22} className={`${activeNav === item.id ? 'animate-bounce' : 'group-hover:animate-pulse'}`} />
                    <span className="font-semibold">{item.label}</span>
                    {item.active && (
                      <span className="ml-auto w-3 h-3 bg-green-500 rounded-full animate-ping"></span>
                    )}
                  </button>
                )
              })}
            </nav>

            <div className="mt-8 p-5 rounded-2xl bg-gradient-to-br from-primary/30 to-primary-dark/30 border border-primary/40 hover-lift glass-card">
              <div className="flex items-center space-x-3 mb-3">
                <Zap size={20} className="text-yellow-400 animate-pulse" />
                <p className="text-sm font-bold">快速开始</p>
              </div>
              <p className="text-xs text-gray-300 mb-4">
                安装你的第一个AI角色，开始自动化工作
              </p>
              <button className="w-full py-3 bg-gradient-to-r from-primary to-primary-dark rounded-xl font-bold hover:from-primary/90 hover:to-primary-dark/90 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-primary/50 flex items-center justify-center space-x-2">
                <Rocket size={18} />
                <span>探索角色市场</span>
              </button>
            </div>

            {/* 下载统计 */}
            <div className="mt-6 p-4 rounded-2xl glass-card">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-gray-400">今日下载</p>
                <Download size={16} className="text-green-400" />
              </div>
              <p className="text-2xl font-bold">1,247</p>
              <div className="w-full bg-gray-700 rounded-full h-2 mt-2">
                <div 
                  className="bg-gradient-to-r from-green-500 to-teal-400 h-2 rounded-full animate-pulse"
                  style={{ width: '78%' }}
                />
              </div>
            </div>
          </div>
        </aside>

        {/* 侧边栏 - 移动版 */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-40 lg:hidden">
            <div className="fixed inset-0 bg-black/70" onClick={() => setSidebarOpen(false)}></div>
            <div className="fixed inset-y-0 left-0 w-56 bg-gradient-to-b from-space-900/95 to-space-950 border-r border-white/20 strong-glass p-6 backdrop-blur-xl">
              <div className="flex justify-end mb-8">
                <button 
                  onClick={() => setSidebarOpen(false)}
                  className="p-2 rounded-lg bg-white/20 hover:bg-white/30"
                >
                  <X size={20} />
                </button>
              </div>
              <nav className="space-y-3">
                {navigationItems.map((item) => {
                  const Icon = item.icon
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActiveNav(item.id)
                        setCurrentPage(item.id)
                        window.location.hash = '#' + item.id
                        setSidebarOpen(false)
                      }}
                      className={`w-full flex items-center space-x-4 px-5 py-4 rounded-2xl transition-all duration-300 ${
                        activeNav === item.id
                          ? 'bg-gradient-to-r from-primary/40 to-primary-dark/40 text-white'
                          : 'text-gray-400 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      <Icon size={24} />
                      <span className="font-semibold text-lg">{item.label}</span>
                    </button>
                  )
                })}
              </nav>
            </div>
          </div>
        )}

        {/* 主内容区 */}
        <main className="flex-1 relative z-10">
          {/* 页面条件渲染 */}
          {currentPage === 'my-company' && <MyCompany />}
          {currentPage === 'control-panel' && <ControlPanel />}
          {currentPage === 'local-knowledge' && <KnowledgeBase />}
          {currentPage === 'knowledge-market' && <KnowledgeMarket />}
          {currentPage === 'workflows' && <WorkflowMarket />}
          {currentPage === 'chat' && <ChatPage />}
          {currentPage === 'settings' && (
            <div className="min-h-[60vh] flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center mx-auto mb-6">
                  <Settings size={32} className="text-blue-400" />
                </div>
                <h2 className="text-2xl font-bold mb-4">⚙️ 系统设置</h2>
                <p className="text-gray-300 mb-6">平台设置和配置功能正在开发中...</p>
                <button className="px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl font-bold hover:from-blue-600 hover:to-cyan-600 transition-all duration-300">
                  查看基础设置
                </button>
              </div>
            </div>
          )}
          
          {/* 如果没有匹配的页面，显示默认仪表盘 */}
          {!currentPage && <Dashboard />}
        </main>
      </div>

      {/* 底部状态栏 */}

    </div>
  )
}

export default App