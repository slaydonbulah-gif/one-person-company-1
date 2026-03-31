import React, { useState, useEffect } from 'react'
import { 
  BarChart3, 
  TrendingUp,
  Activity,
  Shield,
  Cloud,
  Cpu,
  Database,
  Zap,
  Bell,
  Settings,
  Download,
  Upload
} from 'lucide-react'
import { openclawAPI } from '../services/openclaw-api'

const Dashboard: React.FC = () => {
  const [systemStatus, setSystemStatus] = useState('正常')
  const [autoUpdate, setAutoUpdate] = useState(true)
  const [systemHealth, setSystemHealth] = useState<any>(null)
  const [nodes, setNodes] = useState<any[]>([])
  const [sessions, setSessions] = useState<any[]>([])
  const [agents, setAgents] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // 配置：是否使用真实OpenClaw API
  const USE_REAL_API = false // 设置为true时使用真实API数据

  // 获取真实系统数据
  useEffect(() => {
    if (!USE_REAL_API) {
      setLoading(false)
      return
    }

    const fetchData = async () => {
      try {
        setLoading(true)
        setError(null)
        
        // 尝试连接OpenClaw网关
        await openclawAPI.connect()
        
        // 并行获取所有数据
        const [health, nodesData, sessionsData, agentsData] = await Promise.all([
          openclawAPI.getSystemHealth(),
          openclawAPI.getNodes(),
          openclawAPI.getSessions(),
          openclawAPI.getAgents(),
        ])
        
        setSystemHealth(health)
        setNodes(nodesData)
        setSessions(sessionsData)
        setAgents(agentsData)
        
        // 根据健康状态更新系统状态
        if (health?.status === 'healthy') {
          setSystemStatus('正常')
        } else {
          setSystemStatus('异常')
        }
        
      } catch (err) {
        console.error('获取系统数据失败:', err)
        setError('无法连接到OpenClaw网关，请检查网关状态')
        setSystemStatus('异常')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
    
    // 每30秒刷新一次数据
    const interval = setInterval(fetchData, 30000)
    return () => clearInterval(interval)
  }, [])

  // 系统指标 - 根据USE_REAL_API配置使用真实或模拟数据
  const systemMetrics = USE_REAL_API && systemHealth ? [
    // 真实数据指标 - 根据systemHealth生成
    { title: '网关状态', value: systemHealth?.status === 'healthy' ? '正常' : '异常', change: systemHealth?.status === 'healthy' ? '正常' : '异常', color: 'from-blue-500 to-cyan-500', icon: Cpu },
    { title: '节点数量', value: `${nodes.length}个`, change: nodes.length > 0 ? `在线${nodes.length}个` : '无节点', color: 'from-purple-500 to-pink-500', icon: Database },
    { title: '活跃会话', value: `${sessions.length}个`, change: sessions.length > 0 ? `活跃${sessions.length}个` : '无会话', color: 'from-green-500 to-teal-500', icon: Cloud },
    { title: '可用代理', value: `${agents.length}个`, change: agents.length > 0 ? `可用${agents.length}个` : '无代理', color: 'from-orange-500 to-red-500', icon: Zap },
  ] : [
    // 模拟数据指标
    { title: 'CPU使用率', value: '24%', change: '+2%', color: 'from-blue-500 to-cyan-500', icon: Cpu },
    { title: '内存使用', value: '3.2GB', change: '-0.4GB', color: 'from-purple-500 to-pink-500', icon: Database },
    { title: '网络流量', value: '1.4MB/s', change: '+0.2MB', color: 'from-green-500 to-teal-500', icon: Cloud },
    { title: 'API响应', value: '127ms', change: '-18ms', color: 'from-orange-500 to-red-500', icon: Zap },
  ]

  const recentActivities = [
    { id: 1, action: '安装了新角色', target: '前端开发专家', time: '2分钟前', user: '哈利' },
    { id: 2, action: '创建了工作流', target: '日报自动生成', time: '15分钟前', user: '系统' },
    { id: 3, action: '更新了知识库', target: '公司产品文档', time: '1小时前', user: '哈利' },
    { id: 4, action: 'API调用', target: 'OpenAI GPT-4', time: '3小时前', user: '系统' },
    { id: 5, action: '系统备份', target: '数据库完整备份', time: '6小时前', user: '自动任务' },
  ]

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
        {/* 标题和状态 */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2 bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent">
                控制面板
              </h1>
              <p className="text-gray-300">
                系统监控、性能指标和活动日志
              </p>
            </div>
            <div className="mt-4 md:mt-0 flex items-center space-x-4">
              <div className={`px-4 py-2 rounded-2xl flex items-center space-x-2 ${
                systemStatus === '正常' 
                  ? 'bg-green-500/20 border border-green-500/30 text-green-400'
                  : 'bg-red-500/20 border border-red-500/30 text-red-400'
              }`}>
                <div className={`w-2 h-2 rounded-full ${systemStatus === '正常' ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></div>
                <span>系统状态: {systemStatus}</span>
              </div>
              <button className="px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl font-bold hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 hover:scale-105 flex items-center space-x-2">
                <Settings size={20} />
                <span>系统设置</span>
              </button>
            </div>
          </div>

          {/* 系统指标 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {systemMetrics.map((metric, index) => {
              const Icon = metric.icon
              return (
                <div 
                  key={metric.title}
                  className="rounded-2xl border border-white/10 bg-white/5 p-6 hover-lift group relative overflow-hidden"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className={`absolute -top-10 -right-10 w-20 h-20 bg-gradient-to-br ${metric.color} opacity-10 rounded-full blur-xl group-hover:opacity-20 transition-opacity duration-500`} />
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-sm text-gray-400">{metric.title}</p>
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${metric.color} flex items-center justify-center`}>
                      <Icon size={20} />
                    </div>
                  </div>
                  <p className="text-3xl font-bold mb-1">{metric.value}</p>
                  <p className={`text-sm flex items-center ${
                    metric.change.startsWith('+') ? 'text-green-400' : 'text-red-400'
                  }`}>
                    <span className="w-2 h-2 bg-current rounded-full mr-2 animate-pulse"></span>
                    {metric.change}
                  </p>
                </div>
              )
            })}
          </div>
        </div>

        {/* 双栏布局 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* 左侧：活动日志 */}
          <div className="rounded-3xl galaxy-card border border-white/20 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">📝 最近活动</h2>
              <Activity size={24} className="text-blue-400" />
            </div>
            
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-start space-x-4 p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center">
                    <Bell size={20} className="text-blue-400" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-medium">{activity.action}</p>
                      <span className="text-xs text-gray-400">{activity.time}</span>
                    </div>
                    <p className="text-sm text-gray-300 mb-1">{activity.target}</p>
                    <p className="text-xs text-gray-400">操作者: {activity.user}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <button className="w-full mt-6 px-4 py-3 rounded-2xl bg-white/10 border border-white/20 hover:bg-white/20 transition-all duration-300 text-center">
              查看全部活动日志
            </button>
          </div>

          {/* 右侧：系统设置 */}
          <div className="rounded-3xl galaxy-card border border-white/20 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">⚙️ 快速设置</h2>
              <Settings size={24} className="text-purple-400" />
            </div>
            
            <div className="space-y-6">
              <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500/20 to-teal-500/20 flex items-center justify-center">
                    <Upload size={20} className="text-green-400" />
                  </div>
                  <div>
                    <p className="font-medium">自动更新</p>
                    <p className="text-sm text-gray-400">系统自动下载更新</p>
                  </div>
                </div>
                <button 
                  onClick={() => setAutoUpdate(!autoUpdate)}
                  className={`w-12 h-6 rounded-full transition-colors duration-300 ${
                    autoUpdate ? 'bg-green-500' : 'bg-gray-600'
                  }`}
                >
                  <div className={`w-5 h-5 rounded-full bg-white transform transition-transform duration-300 ${
                    autoUpdate ? 'translate-x-7' : 'translate-x-1'
                  }`} />
                </button>
              </div>
              
              <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center">
                    <Shield size={20} className="text-purple-400" />
                  </div>
                  <div>
                    <p className="font-medium">安全模式</p>
                    <p className="text-sm text-gray-400">增强安全防护</p>
                  </div>
                </div>
                <button className="px-4 py-2 bg-purple-500/20 border border-purple-500/30 rounded-xl hover:bg-purple-500/30 transition-colors">
                  启用
                </button>
              </div>
              
              <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center">
                    <Cloud size={20} className="text-blue-400" />
                  </div>
                  <div>
                    <p className="font-medium">云端备份</p>
                    <p className="text-sm text-gray-400">自动备份到云端</p>
                  </div>
                </div>
                <button className="px-4 py-2 bg-blue-500/20 border border-blue-500/30 rounded-xl hover:bg-blue-500/30 transition-colors">
                  配置
                </button>
              </div>
              
              <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500/20 to-red-500/20 flex items-center justify-center">
                    <Download size={20} className="text-orange-400" />
                  </div>
                  <div>
                    <p className="font-medium">数据导出</p>
                    <p className="text-sm text-gray-400">导出所有配置数据</p>
                  </div>
                </div>
                <button className="px-4 py-2 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl font-bold hover:from-orange-600 hover:to-red-600 transition-all duration-300">
                  立即导出
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 性能图表区域 */}
        <div className="mt-8 rounded-3xl galaxy-card border border-white/20 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold mb-2">📊 性能趋势</h2>
              <p className="text-gray-400">过去7天的系统性能指标</p>
            </div>
            <div className="flex items-center space-x-4">
              <button className="px-4 py-2 rounded-xl bg-white/10 border border-white/20 hover:bg-white/20 transition-colors text-sm">
                最近7天
              </button>
              <button className="px-4 py-2 rounded-xl bg-white/10 border border-white/20 hover:bg-white/20 transition-colors text-sm">
                最近30天
              </button>
              <button className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 text-sm">
                导出报告
              </button>
            </div>
          </div>
          
          <div className="h-64 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
            <div className="text-center">
              <BarChart3 size={48} className="text-gray-400 mx-auto mb-4" />
              <p className="text-gray-400">性能图表正在加载中...</p>
              <p className="text-sm text-gray-500 mt-2">需要集成图表库来显示详细数据</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            <div className="p-4 rounded-2xl bg-white/5">
              <p className="text-sm text-gray-400 mb-2">平均响应时间</p>
              <p className="text-2xl font-bold">143ms</p>
              <p className="text-sm text-green-400 flex items-center">
                <TrendingUp size={14} className="mr-1" />
                较上周提升12%
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-white/5">
              <p className="text-sm text-gray-400 mb-2">错误率</p>
              <p className="text-2xl font-bold">0.4%</p>
              <p className="text-sm text-green-400 flex items-center">
                <TrendingUp size={14} className="mr-1" />
                较上周下降0.2%
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-white/5">
              <p className="text-sm text-gray-400 mb-2">用户满意度</p>
              <p className="text-2xl font-bold">98.2%</p>
              <p className="text-sm text-yellow-400 flex items-center">
                <TrendingUp size={14} className="mr-1" />
                保持稳定
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard