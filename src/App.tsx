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
import NodeManagement from './pages/NodeManagement'
import AutomationWorkflow from './pages/AutomationWorkflow'
import DataAnalysis from './pages/DataAnalysis'
import LocalKnowledge from './pages/LocalKnowledge'
import VirtualDesktop from './pages/VirtualDesktop'
import AgentChatModal from './pages/AgentChatModal'
import AgentConfigModal from './pages/AgentConfigModal'
import AgentScheduleModal from './pages/AgentScheduleModal'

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
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false)
  const [isMaximized, setIsMaximized] = useState(false)
  const [gatewayStatus, setGatewayStatus] = useState<'running' | 'stopped' | 'unknown'>('unknown')
  const [isRestarting, setIsRestarting] = useState(false)
  const animationRef = useRef<number>()
  const statusTimerRef = useRef<NodeJS.Timeout | null>(null)

  // 弹窗和角色状态
  const [selectedRoles, setSelectedRoles] = useState<any[]>([])
  const [modal, setModal] = useState<{ type: 'chat' | 'config' | 'schedule' | null; agent: any }>({ type: null, agent: null })
  const [prevSidebarCollapsed, setPrevSidebarCollapsed] = useState(false)

  // 监听页面切换（仅调试）
  useEffect(() => {
    console.log('🔥 currentPage 变化为:', currentPage)
  }, [currentPage])

  // 动态光晕效果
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

  // 监听 hash 变化，切换页面
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.substring(1)
      console.log('📍 hash 变化，当前 hash =', hash)

      if (hash === 'agents') {
        setCurrentPage('my-company')
        setActiveNav('agents')
      } else if (hash && [
        'control-panel',
        'local-knowledge',
        'knowledge-market',
        'workflows',
        'chat',
        'chat-interface',
        'settings',
        'node-management',
        'automation-workflow',
        'data-analysis',
        'virtual-desktop'
      ].includes(hash)) {
        let page = hash
        if (hash === 'chat-interface') page = 'chat'
        setCurrentPage(page)
        setActiveNav(page)
      } else if (hash === 'my-company' || hash === '') {
        setCurrentPage('my-company')
        setActiveNav('my-company')
      }

      if (hash === 'virtual-desktop') {
        setIsSidebarCollapsed(true)
      }
    }

    handleHashChange()
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  // 监听窗口最大化状态
  useEffect(() => {
    window.windowControls?.isMaximized().then(setIsMaximized)
    const handleMaximized = () => setIsMaximized(true)
    const handleUnmaximized = () => setIsMaximized(false)
    window.windowControls?.onMaximized(handleMaximized)
    window.windowControls?.onUnmaximized(handleUnmaximized)
    return () => {}
  }, [])

  // ================= 引擎状态检测（使用 aiEngineAPI） =================
  const checkEngineStatus = async () => {
    try {
      const status = await window.aiEngineAPI?.getStatus();
      setGatewayStatus(status === 'running' ? 'running' : 'stopped');
    } catch (error) {
      setGatewayStatus('stopped');
    }
  };

  // 轮询 + 实时监听
  useEffect(() => {
    if (!window.aiEngineAPI) return;
    
    // 立即检查一次
    checkEngineStatus();
    
    // 每 3 秒轮询
    statusTimerRef.current = setInterval(checkEngineStatus, 3000);
    
    // 监听主进程推送的状态变化
    window.aiEngineAPI.onStatus((status: 'running' | 'stopped') => {
      setGatewayStatus(status);
    });
    
    return () => {
      if (statusTimerRef.current) clearInterval(statusTimerRef.current);
    };
  }, []);

  // 重启引擎
  const handleRestart = async () => {
    if (isRestarting) return;
    setIsRestarting(true);
    try {
      await window.aiEngineAPI?.restart();
      // 轮询和监听会自动更新状态
      setTimeout(() => {
        setIsRestarting(false);
      }, 5000);
    } catch (error) {
      console.error('重启失败:', error);
      setIsRestarting(false);
    }
  };

  // 雇佣角色
  const hireRole = (role: any) => {
    if (!selectedRoles.some(r => r.id === role.id)) {
      setSelectedRoles([...selectedRoles, role])
    }
  }

  // 解雇角色
  const fireRole = (role: any) => {
    if (confirm(`确定要解雇 ${role.name} 吗？`)) {
      setSelectedRoles(selectedRoles.filter(r => r.id !== role.id))
    }
  }

  // 打开弹窗
  const openModal = (type: 'chat' | 'config' | 'schedule', agent: any) => {
    setModal({ type, agent })
    setPrevSidebarCollapsed(isSidebarCollapsed)
    if (!isSidebarCollapsed) {
      setIsSidebarCollapsed(true)
    }
  }

  // 关闭弹窗
  const closeModal = () => {
    setModal({ type: null, agent: null })
    setIsSidebarCollapsed(prevSidebarCollapsed)
  }

  return (
    <div className="relative h-screen bg-nebula text-white overflow-hidden">
      <Particles />
      <div 
        className="absolute inset-0 z-0 opacity-20"
        style={{
          background: `radial-gradient(circle at ${50 + Math.sin(Date.now()/2000)*10}% ${50 + Math.cos(Date.now()/2000)*10}%, rgba(76, 29, 149, ${glowIntensity * 0.15}) 0%, transparent 50%)`,
          transition: 'background 0.5s ease',
        }}
      />

      <div className="flex h-full">
        {/* 侧边栏 */}
        <aside className={`flex flex-col glass-panel border-r border-white/5 z-20 transition-all duration-300 ${
          isSidebarCollapsed ? 'w-14' : 'w-60 md:w-48 lg:w-60'
        }`}>
          {/* Logo 区域 */}
          <div className={`pt-5 pb-2 ${isSidebarCollapsed ? 'px-2 justify-center' : 'px-4'}`}>
            <div className={`flex items-center ${isSidebarCollapsed ? 'justify-center' : 'gap-3'}`}>
              <div className="size-8 bg-primary rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(236,91,19,0.4)]">
                <span className="material-symbols-outlined text-white">rocket_launch</span>
              </div>
              {!isSidebarCollapsed && (
                <div className="whitespace-nowrap">
                  <h1 className="text-base font-bold tracking-tight text-white leading-tight">一人公司</h1>
                  <span className="text-[9px] text-primary uppercase tracking-widest font-semibold block">ONE-PERSON PLATFORM</span>
                </div>
              )}
            </div>
          </div>

          {/* 导航菜单 */}
          <nav className="flex-1 px-3 space-y-1 mt-3">
            <a
              className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-all group ${
                activeNav === 'control-panel' ? 'bg-primary/20 border border-primary/30 text-white' : 'text-slate-400 hover:bg-white/5 hover:text-white'
              } ${isSidebarCollapsed ? 'justify-center px-2' : ''}`}
              href="#control-panel"
              onClick={(e) => {
                e.preventDefault();
                window.location.hash = 'control-panel';
              }}
            >
              <span className="material-symbols-outlined text-xl group-hover:text-primary">dashboard</span>
              {!isSidebarCollapsed && <span className="text-sm font-semibold">控制面板</span>}
            </a>
            <a
              className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-all group ${
                activeNav === 'node-management' ? 'bg-primary/20 border border-primary/30 text-white' : 'text-slate-400 hover:bg-white/5 hover:text-white'
              } ${isSidebarCollapsed ? 'justify-center px-2' : ''}`}
              href="#node-management"
              onClick={(e) => {
                e.preventDefault();
                window.location.hash = 'node-management';
              }}
            >
              <span className="material-symbols-outlined text-xl group-hover:text-blue-400">account_tree</span>
              {!isSidebarCollapsed && <span className="text-sm font-semibold">节点管理</span>}
            </a>
            <a
              className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-all group ${
                activeNav === 'automation-workflow' ? 'bg-primary/20 border border-primary/30 text-white' : 'text-slate-400 hover:bg-white/5 hover:text-white'
              } ${isSidebarCollapsed ? 'justify-center px-2' : ''}`}
              href="#automation-workflow"
              onClick={(e) => {
                e.preventDefault();
                window.location.hash = 'automation-workflow';
              }}
            >
              <span className="material-symbols-outlined text-xl group-hover:text-purple-400">memory</span>
              {!isSidebarCollapsed && <span className="text-sm font-semibold">自动化工作流</span>}
            </a>
            <a
              className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-all group ${
                activeNav === 'data-analysis' ? 'bg-primary/20 border border-primary/30 text-white' : 'text-slate-400 hover:bg-white/5 hover:text-white'
              } ${isSidebarCollapsed ? 'justify-center px-2' : ''}`}
              href="#data-analysis"
              onClick={(e) => {
                e.preventDefault();
                window.location.hash = 'data-analysis';
              }}
            >
              <span className="material-symbols-outlined text-xl group-hover:text-cyan-400">monitoring</span>
              {!isSidebarCollapsed && <span className="text-sm font-semibold">数据分析</span>}
            </a>
            <div className="h-px bg-white/5 my-2"></div>
            <a
              className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-all ${
                activeNav === 'my-company' ? 'bg-primary/20 border border-primary/30 text-white' : 'text-slate-400 hover:bg-white/5 hover:text-white'
              } ${isSidebarCollapsed ? 'justify-center px-2' : ''}`}
              href="#my-company"
              onClick={(e) => {
                e.preventDefault();
                window.location.hash = 'my-company';
              }}
            >
              <span className={`material-symbols-outlined text-xl ${activeNav === 'my-company' ? 'text-primary' : 'group-hover:text-primary'}`}>business_center</span>
              {!isSidebarCollapsed && <span className="text-sm font-semibold">我的公司</span>}
            </a>
            <a
              className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-all ${
                activeNav === 'agents' ? 'bg-primary/20 border border-primary/30 text-white' : 'text-slate-400 hover:bg-white/5 hover:text-white'
              } ${isSidebarCollapsed ? 'justify-center px-2' : ''}`}
              href="#agents"
              onClick={(e) => {
                e.preventDefault();
                window.location.hash = 'agents';
              }}
            >
              <span className={`material-symbols-outlined text-xl ${activeNav === 'agents' ? 'text-primary' : 'group-hover:text-blue-400'}`}>group</span>
              {!isSidebarCollapsed && <span className="text-sm font-semibold">角色市场</span>}
            </a>
            <a
              className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-all group ${
                activeNav === 'knowledge-market' ? 'bg-primary/20 border border-primary/30 text-white' : 'text-slate-400 hover:bg-white/5 hover:text-white'
              } ${isSidebarCollapsed ? 'justify-center px-2' : ''}`}
              href="#knowledge-market"
              onClick={(e) => {
                e.preventDefault();
                window.location.hash = 'knowledge-market';
              }}
            >
              <span className="material-symbols-outlined text-xl group-hover:text-emerald-400">psychology</span>
              {!isSidebarCollapsed && <span className="text-sm font-semibold">技能市场</span>}
            </a>
            <a
              className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-all group ${
                activeNav === 'workflows' ? 'bg-primary/20 border border-primary/30 text-white' : 'text-slate-400 hover:bg-white/5 hover:text-white'
              } ${isSidebarCollapsed ? 'justify-center px-2' : ''}`}
              href="#workflows"
              onClick={(e) => {
                e.preventDefault();
                window.location.hash = 'workflows';
              }}
            >
              <span className="material-symbols-outlined text-xl group-hover:text-purple-400">hub</span>
              {!isSidebarCollapsed && <span className="text-sm font-semibold">工作流市场</span>}
            </a>
            <a
              className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-all group ${
                activeNav === 'knowledge-marketplace' ? 'bg-primary/20 border border-primary/30 text-white' : 'text-slate-400 hover:bg-white/5 hover:text-white'
              } ${isSidebarCollapsed ? 'justify-center px-2' : ''}`}
              href="#knowledge-marketplace"
              onClick={(e) => {
                e.preventDefault();
                window.location.hash = 'knowledge-marketplace';
              }}
            >
              <span className="material-symbols-outlined text-xl group-hover:text-cyan-400">local_library</span>
              {!isSidebarCollapsed && <span className="text-sm font-semibold">知识库市场</span>}
            </a>
            <a
              className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-all group ${
                activeNav === 'local-knowledge' ? 'bg-primary/20 border border-primary/30 text-white' : 'text-slate-400 hover:bg-white/5 hover:text-white'
              } ${isSidebarCollapsed ? 'justify-center px-2' : ''}`}
              href="#local-knowledge"
              onClick={(e) => {
                e.preventDefault();
                window.location.hash = 'local-knowledge';
              }}
            >
              <span className="material-symbols-outlined text-xl group-hover:text-amber-400">folder</span>
              {!isSidebarCollapsed && <span className="text-sm font-semibold">本地知识库</span>}
            </a>
            <a
              className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-all group ${
                activeNav === 'chat' ? 'bg-primary/20 border border-primary/30 text-white' : 'text-slate-400 hover:bg-white/5 hover:text-white'
              } ${isSidebarCollapsed ? 'justify-center px-2' : ''}`}
              href="#chat"
              onClick={(e) => {
                e.preventDefault();
                window.location.hash = 'chat';
              }}
            >
              <span className="material-symbols-outlined text-xl group-hover:text-green-400">chat</span>
              {!isSidebarCollapsed && <span className="text-sm font-semibold">聊天界面</span>}
            </a>

            {/* 折叠/展开按钮 */}
            <div
              onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
              className={`flex items-center ${isSidebarCollapsed ? 'justify-center' : 'justify-start'} px-4 py-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 cursor-pointer transition-all`}
            >
              <span className="material-symbols-outlined text-xl">
                {isSidebarCollapsed ? 'chevron_right' : 'chevron_left'}
              </span>
              {!isSidebarCollapsed && <span className="ml-3 text-sm font-medium">收起侧边栏</span>}
            </div>
          </nav>

          {/* 底部区域 */}
          <div className={`p-3 mt-auto space-y-2 ${isSidebarCollapsed ? 'px-1' : 'px-3'}`}>
            <button 
              className={`w-full py-2 rounded-lg bg-primary hover:bg-primary-dark text-white font-bold text-xs shadow-lg shadow-primary/30 transition-all flex items-center justify-center gap-2 ${isSidebarCollapsed ? 'px-0' : ''}`}
              onClick={() => {
                window.location.hash = 'virtual-desktop';
                setIsSidebarCollapsed(true);
              }}
            >
              <span className="material-symbols-outlined text-base">computer</span>
              {!isSidebarCollapsed && <span>打开虚拟电脑</span>}
            </button>

            <div className={`glass-panel rounded-lg ${isSidebarCollapsed ? 'p-1 flex justify-center' : 'p-2'}`}>
              <div className={`flex items-center ${isSidebarCollapsed ? 'justify-center' : 'gap-2'}`}>
                <div className="size-7 rounded-full bg-gradient-to-br from-primary to-purple-600 border border-white/20 overflow-hidden">
                  <img
                    alt="User Profile Avatar"
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAmQAyo5vd0B846z4bzqYqroVRfsMXAhtFvoAfA7H4ar4UaoLIxDE8D7Tq1KF3DZUyJfIEGebhUdCvWZvAkADS_0bARYhzDD-tQkkFnfrIsbR2al98Yt1VwqLcE1ouaTNIz9Gmrr2TN7FQLwOGzMLzr24LinRIqtd2qdyzwcKNZ2fmmX99aBgOzNHCswFplUY6HvaG4ZEkxZmAxYznrU53zLbD3RkMJ0e_1GRVxeRFZO8IsEJMoo3sgBYJ7_LXyltF2kHtwbS_QxjiX"
                  />
                </div>
                {!isSidebarCollapsed && (
                  <>
                    <div className="flex-1 overflow-hidden">
                      <p className="text-xs font-bold text-white truncate">首席执行官</p>
                      <p className="text-[9px] text-slate-500 truncate">高级订阅用户</p>
                    </div>
                    <span className="material-symbols-outlined text-slate-500 text-xs">settings</span>
                  </>
                )}
              </div>
            </div>
          </div>
        </aside>

        {/* 移动版侧边栏 */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-40 lg:hidden">
            <div className="fixed inset-0 bg-black/70" onClick={() => setSidebarOpen(false)}></div>
            <div className="fixed inset-y-0 left-0 w-64 glass-panel border-r border-white/5 p-6 backdrop-blur-xl overflow-y-auto">
              <div className="flex justify-end mb-8">
                <button onClick={() => setSidebarOpen(false)} className="p-2 rounded-lg bg-white/20 hover:bg-white/30">
                  <X size={20} />
                </button>
              </div>
              <nav className="space-y-3">
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-white/5 hover:text-white" onClick={() => { window.location.hash = 'control-panel'; setSidebarOpen(false); }}>
                  <span className="material-symbols-outlined">dashboard</span>
                  <span>控制面板</span>
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-white/5 hover:text-white" onClick={() => { window.location.hash = 'node-management'; setSidebarOpen(false); }}>
                  <span className="material-symbols-outlined">account_tree</span>
                  <span>节点管理</span>
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-white/5 hover:text-white" onClick={() => { window.location.hash = 'automation-workflow'; setSidebarOpen(false); }}>
                  <span className="material-symbols-outlined">memory</span>
                  <span>自动化工作流</span>
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-white/5 hover:text-white" onClick={() => { window.location.hash = 'data-analysis'; setSidebarOpen(false); }}>
                  <span className="material-symbols-outlined">monitoring</span>
                  <span>数据分析</span>
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-white/5 hover:text-white" onClick={() => { window.location.hash = 'my-company'; setSidebarOpen(false); }}>
                  <span className="material-symbols-outlined">business_center</span>
                  <span>我的公司</span>
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-white/5 hover:text-white" onClick={() => { window.location.hash = 'agents'; setSidebarOpen(false); }}>
                  <span className="material-symbols-outlined">group</span>
                  <span>角色市场</span>
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-white/5 hover:text-white" onClick={() => { window.location.hash = 'knowledge-market'; setSidebarOpen(false); }}>
                  <span className="material-symbols-outlined">psychology</span>
                  <span>技能市场</span>
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-white/5 hover:text-white" onClick={() => { window.location.hash = 'workflows'; setSidebarOpen(false); }}>
                  <span className="material-symbols-outlined">hub</span>
                  <span>工作流市场</span>
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-white/5 hover:text-white" onClick={() => { window.location.hash = 'knowledge-marketplace'; setSidebarOpen(false); }}>
                  <span className="material-symbols-outlined">local_library</span>
                  <span>知识库市场</span>
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-white/5 hover:text-white" onClick={() => { window.location.hash = 'local-knowledge'; setSidebarOpen(false); }}>
                  <span className="material-symbols-outlined">folder</span>
                  <span>本地知识库</span>
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-white/5 hover:text-white" onClick={() => { window.location.hash = 'chat'; setSidebarOpen(false); }}>
                  <span className="material-symbols-outlined">chat</span>
                  <span>聊天界面</span>
                </button>
              </nav>
            </div>
          </div>
        )}

        {/* 右侧区域 */}
        <div className="flex-1 flex flex-col h-full transition-all duration-300">
          <div className="px-6 py-3 border-b border-white/10 bg-black/20 backdrop-blur-sm flex-shrink-0 flex justify-between items-center" style={{ WebkitAppRegion: 'drag' }}>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest">
              {currentPage === 'my-company' && '我的公司 / 团队概览'}
              {currentPage === 'control-panel' && '控制面板 / 系统配置'}
              {currentPage === 'local-knowledge' && '本地知识库 / 文档管理'}
              {currentPage === 'knowledge-market' && '知识库市场 / 发现知识'}
              {currentPage === 'workflows' && '工作流市场 / 自动化流程'}
              {currentPage === 'chat' && '对话 / AI 团队协作'}
              {currentPage === 'settings' && '设置 / 平台偏好'}
              {currentPage === 'node-management' && '节点管理 / 基础设施监控'}
              {currentPage === 'automation-workflow' && '自动化工作流 / 脚本调度'}
              {currentPage === 'data-analysis' && '数据分析 / 性能监控'}
              {currentPage === 'virtual-desktop' && '虚拟电脑 / 桌面环境'}
            </span>
            <div className="flex items-center gap-4">
              {/* AI 引擎状态指示灯 */}
              <div 
                className={`flex items-center gap-1 ${!isRestarting ? 'cursor-pointer group' : 'cursor-default'}`} 
                onClick={!isRestarting ? handleRestart : undefined}
                style={{ WebkitAppRegion: 'no-drag' }}
                title={isRestarting ? '正在重启...' : '点击重启 AI 引擎'}
              >
                <span className={`size-2 rounded-full ${
                  isRestarting ? 'bg-yellow-500 animate-pulse' : 
                  gatewayStatus === 'running' ? 'bg-green-500 animate-pulse' : 
                  gatewayStatus === 'stopped' ? 'bg-red-500' : 'bg-yellow-500'
                }`}></span>
                <span className={`text-[10px] ${!isRestarting ? 'text-slate-400 group-hover:text-white transition-colors' : 'text-slate-400'}`}>
                  {isRestarting ? '正在重启...' : 
                   gatewayStatus === 'running' ? 'AI 运行中' : 
                   gatewayStatus === 'stopped' ? 'AI 已停止' : '检查中'}
                </span>
              </div>
              {/* 窗口控制按钮 */}
              <div className="flex gap-2" style={{ WebkitAppRegion: 'no-drag' }}>
                <button onClick={() => window.windowControls?.minimize()} className="w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white text-xs">—</button>
                <button onClick={() => window.windowControls?.maximize()} className="w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white text-xs">{isMaximized ? '❐' : '□'}</button>
                <button onClick={() => window.windowControls?.close()} className="w-6 h-6 rounded-full bg-white/10 hover:bg-red-500 flex items-center justify-center text-white text-xs">✕</button>
              </div>
            </div>
          </div>

          <main className="flex-1 relative z-10 min-h-0 overflow-auto custom-scrollbar">
            {currentPage === 'my-company' && <MyCompany selectedRoles={selectedRoles} setSelectedRoles={setSelectedRoles} hireRole={hireRole} fireRole={fireRole} openModal={openModal} closeModal={closeModal} />}
            {currentPage === 'control-panel' && <ControlPanel />}
            {currentPage === 'local-knowledge' && <LocalKnowledge />}
            {currentPage === 'knowledge-market' && <KnowledgeMarket />}
            {currentPage === 'workflows' && <WorkflowMarket />}
            {currentPage === 'chat' && (
               <ChatPage selectedRoles={selectedRoles} />
            )}
            {currentPage === 'node-management' && <NodeManagement />}
            {currentPage === 'automation-workflow' && <AutomationWorkflow />}
            {currentPage === 'data-analysis' && <DataAnalysis />}
            {currentPage === 'virtual-desktop' && (
              <VirtualDesktop 
                onExpandSidebar={() => setIsSidebarCollapsed(false)}
                onExit={() => {
                  setIsSidebarCollapsed(false);
                  window.location.hash = 'my-company';
                }}
              />
            )}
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
            {!currentPage && <Dashboard />}
          </main>
        </div>
      </div>

      {/* 弹窗渲染 */}
      {currentPage === 'my-company' && modal.type === 'chat' && modal.agent && (
        <AgentChatModal agent={modal.agent} onClose={closeModal} />
      )}
      {currentPage === 'my-company' && modal.type === 'config' && modal.agent && (
        <AgentConfigModal agent={modal.agent} onClose={closeModal} onFire={() => fireRole(modal.agent)} />
      )}
      {currentPage === 'my-company' && modal.type === 'schedule' && modal.agent && (
        <AgentScheduleModal agent={modal.agent} onClose={closeModal} />
      )}
    </div>
  )
}

export default App