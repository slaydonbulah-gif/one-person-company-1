import { useState, useEffect } from 'react';
import { useConfigStore } from '../stores/configStore';

// 本地定义 ModelConfig，避免导入问题
interface ModelConfig {
  id: string;
  name: string;
  model: string;
  provider: string;
  apiKey: string;
  baseUrl?: string;
  isDefault?: boolean;
}

const ControlPanel: React.FC = () => {
  // 原有静态数据
  const [healthPercent] = useState(98);
  const [cpuUsage] = useState(12.5);
  const [memoryUsed] = useState(4.2);
  const [memoryTotal] = useState(16);
  const [networkSpeed] = useState(124);
  const [activeSessions] = useState([
    { id: '#OC-9921', source: 'WebApp-Frontend', model: 'GPT-4o', tokens: 1204, duration: '12s', status: 'processing' },
    { id: '#OC-9920', source: 'iOS-MobileApp', model: 'Llama-3', tokens: 512, duration: '45s', status: 'queued' },
    { id: '#OC-9918', source: 'Background-Worker', model: 'GPT-4o', tokens: 8912, duration: '2m 14s', status: 'streaming' },
  ]);

  const [feishuEnabled, setFeishuEnabled] = useState(true);
  const [telegramEnabled, setTelegramEnabled] = useState(false);
  const [slackEnabled, setSlackEnabled] = useState(false);
  const [webhookEnabled, setWebhookEnabled] = useState(false);
  const [discordEnabled, setDiscordEnabled] = useState(false);

  // 从 store 获取配置
  const { serviceUrl, authToken, models, setServiceUrl, setAuthToken, addModel, updateModel, removeModel, setDefaultModel } = useConfigStore();

  const [gatewayStatus, setGatewayStatus] = useState<'running' | 'stopped' | 'unknown'>('unknown');
  const [editingModel, setEditingModel] = useState<ModelConfig | null>(null);
  const [showModelForm, setShowModelForm] = useState(false);
  const [formData, setFormData] = useState<Partial<ModelConfig>>({});

  // 监听网关状态
  useEffect(() => {
    if (window.aiEngineAPI) {
      window.aiEngineAPI.getStatus().then(setGatewayStatus);
      window.aiEngineAPI.onStatus(setGatewayStatus);
    }
  }, []);

  // 同步模型到后端
  const syncModels = async () => {
    try {
      await window.aiEngineAPI?.syncModels(models);
    } catch (error) {
      console.error('同步模型配置失败:', error);
    }
  };

  const handleSaveModel = async () => {
    if (!formData.name || !formData.model || !formData.provider) return;
    if (editingModel) {
      updateModel(editingModel.id, formData);
    } else {
      addModel({
        id: Date.now().toString(),
        name: formData.name,
        model: formData.model,
        provider: formData.provider,
        apiKey: formData.apiKey || '',
        baseUrl: formData.baseUrl || '',
      });
    }
    setShowModelForm(false);
    setEditingModel(null);
    setFormData({});
    await syncModels();
  };

  const handleEditModel = (model: ModelConfig) => {
    setEditingModel(model);
    setFormData(model);
    setShowModelForm(true);
  };

  const handleDeleteModel = async (id: string) => {
    if (confirm('确定要删除该模型吗？')) {
      removeModel(id);
      await syncModels();
    }
  };

  const handleSetDefault = async (id: string) => {
    setDefaultModel(id);
    await syncModels();
  };

  return (
    <div className="p-6">
      {/* 顶部并排卡片：健康度 + 配置 */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px', marginBottom: '32px' }}>
        {/* 健康度环形图 */}
        <div style={{ flex: '1 1 0%', minWidth: '280px' }} className="glass-panel rounded-xl p-5 flex flex-col items-center justify-center text-center relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-2 opacity-20 group-hover:opacity-40 transition-opacity">
            <span className="material-symbols-outlined text-4xl text-neon-blue">verified_user</span>
          </div>
          <p className="text-slate-400 text-[11px] font-medium mb-3 uppercase tracking-widest">系统健康度</p>
          <div className="relative size-36 flex items-center justify-center">
            <svg className="size-full -rotate-90 transform" viewBox="0 0 100 100">
              <circle className="text-slate-800" cx="50" cy="50" fill="transparent" r="45" stroke="currentColor" strokeWidth="8" />
              <circle
                className="text-primary"
                cx="50"
                cy="50"
                fill="transparent"
                r="45"
                stroke="currentColor"
                strokeDasharray="282.7"
                strokeDashoffset={282.7 * (1 - healthPercent / 100)}
                strokeLinecap="round"
                strokeWidth="8"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-bold text-slate-100">{healthPercent}%</span>
              <span className="text-[9px] text-primary font-medium tracking-tighter">稳定运行</span>
            </div>
          </div>
          <div className="mt-3 flex items-center gap-2 px-3 py-1 bg-primary/10 rounded-full border border-primary/20">
            <span className="size-1.5 bg-primary rounded-full"></span>
            <span className="text-[9px] font-semibold text-primary uppercase">实时监控中</span>
          </div>
        </div>

        {/* AI 服务与模型配置 */}
        <div style={{ flex: '2 1 0%', minWidth: '380px' }} className="glass-panel rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-slate-100">AI 服务与模型配置</h3>
            <span className="text-[9px] text-slate-500 bg-slate-800/50 px-2 py-0.5 rounded">最后同步: 2分钟前</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* AI 服务地址 */}
            <div className="space-y-2">
              <label className="block text-[11px] font-medium text-slate-400">AI 服务地址</label>
              <input
                type="text"
                value={serviceUrl}
                onChange={(e) => setServiceUrl(e.target.value)}
                className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-3 py-2 text-slate-200 focus:outline-none focus:ring-1 focus:ring-primary text-sm"
                placeholder="http://127.0.0.1:18789/v1"
              />
            </div>
            {/* 服务认证密钥 */}
            <div className="space-y-2">
              <label className="block text-[11px] font-medium text-slate-400">服务认证密钥 (可选)</label>
              <input
                type="password"
                value={authToken}
                onChange={(e) => setAuthToken(e.target.value)}
                className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-3 py-2 text-slate-200 focus:outline-none text-sm"
                placeholder="如需要则填写"
              />
            </div>
          </div>

          {/* 模型配置列表 */}
          <div className="mt-6">
            <div className="flex justify-between items-center mb-3">
              <h4 className="text-sm font-semibold text-slate-200">已配置模型</h4>
              <button
                onClick={() => {
                  setEditingModel(null);
                  setFormData({});
                  setShowModelForm(true);
                }}
                className="text-xs text-primary hover:text-primary/80"
              >
                + 添加模型
              </button>
            </div>
            {models.length === 0 ? (
              <div className="text-center py-4 text-slate-400 text-xs">暂无模型，请点击“添加模型”</div>
            ) : (
              <div className="space-y-2">
                {models.map((model) => (
                  <div key={model.id} className="flex items-center justify-between p-2 bg-slate-800/30 rounded border border-slate-700">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-white">{model.name}</span>
                        {model.isDefault && (
                          <span className="text-[9px] bg-primary/20 text-primary px-1.5 py-0.5 rounded-full">默认</span>
                        )}
                      </div>
                      <div className="text-[10px] text-slate-400">
                        {model.model} ({model.provider})
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {!model.isDefault && (
                        <button onClick={() => handleSetDefault(model.id)} className="text-slate-400 hover:text-primary text-xs">
                          设为默认
                        </button>
                      )}
                      <button onClick={() => handleEditModel(model)} className="text-slate-400 hover:text-white text-xs">编辑</button>
                      <button onClick={() => handleDeleteModel(model.id)} className="text-slate-400 hover:text-red-400 text-xs">删除</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 模型编辑表单（模态框） */}
          {showModelForm && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
              <div className="bg-[#231916] rounded-xl p-6 w-96 border border-orange-500/20 shadow-xl">
                <h3 className="text-lg font-bold text-white mb-4">{editingModel ? '编辑模型' : '添加模型'}</h3>
                <div className="space-y-3">
                  <input
                    type="text"
                    placeholder="模型显示名称（如 GPT-4o）"
                    value={formData.name || ''}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-slate-800/70 border border-orange-500/30 rounded px-3 py-2 text-white text-sm"
                  />
                  <input
                    type="text"
                    placeholder="模型标识（如 gpt-4o）"
                    value={formData.model || ''}
                    onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                    className="w-full bg-slate-800/70 border border-orange-500/30 rounded px-3 py-2 text-white text-sm"
                  />
                  <select
                    value={formData.provider || ''}
                    onChange={(e) => setFormData({ ...formData, provider: e.target.value })}
                    className="w-full bg-slate-800/70 border border-orange-500/30 rounded px-3 py-2 text-white text-sm"
                  >
                    <option value="">选择提供商</option>
                    <option value="openai">OpenAI</option>
                    <option value="deepseek">DeepSeek</option>
                    <option value="anthropic">Anthropic (Claude)</option>
                    <option value="google">Google Gemini</option>
                    <option value="custom">自定义</option>
                  </select>
                  <input
                    type="password"
                    placeholder="API Key"
                    value={formData.apiKey || ''}
                    onChange={(e) => setFormData({ ...formData, apiKey: e.target.value })}
                    className="w-full bg-slate-800/70 border border-orange-500/30 rounded px-3 py-2 text-white text-sm"
                  />
                  <input
                    type="text"
                    placeholder="API 地址（可选，仅自定义时需填）"
                    value={formData.baseUrl || ''}
                    onChange={(e) => setFormData({ ...formData, baseUrl: e.target.value })}
                    className="w-full bg-slate-800/70 border border-orange-500/30 rounded px-3 py-2 text-white text-sm"
                  />
                </div>
                <div className="flex justify-end gap-2 mt-6">
                  <button onClick={() => setShowModelForm(false)} className="px-4 py-2 bg-slate-700 text-white rounded hover:bg-slate-600">取消</button>
                  <button onClick={handleSaveModel} className="px-4 py-2 bg-primary text-white rounded hover:bg-primary/80">保存</button>
                </div>
              </div>
            </div>
          )}

          {/* 原有的并发限制等三个小卡片 */}
          <div className="mt-4 flex flex-wrap gap-2">
            <div className="flex-1 min-w-[100px] p-2 bg-slate-900/40 border border-slate-800 rounded-lg">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[8px] text-slate-500 uppercase font-bold tracking-wider">并发限制</span>
                <span className="material-symbols-outlined text-primary text-xs">bolt</span>
              </div>
              <div className="text-sm font-bold">1,000 / s</div>
            </div>
            <div className="flex-1 min-w-[100px] p-2 bg-slate-900/40 border border-slate-800 rounded-lg">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[8px] text-slate-500 uppercase font-bold tracking-wider">上下文长度</span>
                <span className="material-symbols-outlined text-neon-blue text-xs">layers</span>
              </div>
              <div className="text-sm font-bold">128k</div>
            </div>
            <div className="flex-1 min-w-[100px] p-2 bg-slate-900/40 border border-slate-800 rounded-lg">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[8px] text-slate-500 uppercase font-bold tracking-wider">区域加速</span>
                <span className="material-symbols-outlined text-green-400 text-xs">public</span>
              </div>
              <div className="text-sm font-bold">已开启</div>
            </div>
          </div>
        </div>
      </div>

      {/* AI 引擎状态卡片 */}
      <div className="glass-panel rounded-xl p-5 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-bold text-slate-100">AI 引擎状态</h3>
          <span className="text-[9px] text-slate-500 bg-slate-800/50 px-2 py-0.5 rounded">v1.0.0</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className={`size-2.5 rounded-full animate-pulse ${gatewayStatus === 'running' ? 'bg-green-500' : gatewayStatus === 'stopped' ? 'bg-red-500' : 'bg-yellow-500'}`}></span>
            <span className="text-sm text-slate-300">
              {gatewayStatus === 'running' ? '运行中' : gatewayStatus === 'stopped' ? '已停止' : '未知'}
            </span>
          </div>
          <div className="flex gap-2">
            {gatewayStatus !== 'running' && (
              <button onClick={() => window.aiEngineAPI?.start()} className="px-3 py-1 bg-green-600 hover:bg-green-700 text-white text-xs rounded">启动</button>
            )}
            {gatewayStatus === 'running' && (
              <button onClick={() => window.aiEngineAPI?.stop()} className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white text-xs rounded">停止</button>
            )}
            <button onClick={() => window.aiEngineAPI?.restart()} className="px-3 py-1 bg-primary hover:bg-primary/80 text-white text-xs rounded">重启</button>
          </div>
        </div>
        <div className="mt-4 text-xs text-slate-500">
          提示：修改服务地址或认证密钥后，引擎将自动重启以应用新配置。
        </div>
      </div>

      {/* 资源使用卡片 */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px', marginBottom: '32px' }}>
        <div style={{ flex: '1 1 0%', minWidth: '200px' }} className="glass-panel rounded-xl p-5 border-l-4 border-l-primary">
          <div className="flex justify-between items-start mb-3">
            <div>
              <p className="text-slate-400 text-sm">CPU 使用率</p>
              <h4 className="text-2xl font-bold mt-1 tracking-tight">{cpuUsage}%</h4>
            </div>
            <div className="p-2 bg-primary/10 rounded-lg">
              <span className="material-symbols-outlined text-primary">memory</span>
            </div>
          </div>
          <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <div className="bg-primary h-full" style={{ width: `${cpuUsage}%` }}></div>
          </div>
          <div className="flex justify-between mt-3 text-xs text-slate-500">
            <span>8 核心 / 16 线程</span>
            <span className="text-green-400">-2.1% 较昨日</span>
          </div>
        </div>
        <div style={{ flex: '1 1 0%', minWidth: '200px' }} className="glass-panel rounded-xl p-5 border-l-4 border-l-neon-blue">
          <div className="flex justify-between items-start mb-3">
            <div>
              <p className="text-slate-400 text-sm">内存占用</p>
              <h4 className="text-2xl font-bold mt-1 tracking-tight">
                {memoryUsed} GB <span className="text-sm font-normal text-slate-500">/ {memoryTotal}GB</span>
              </h4>
            </div>
            <div className="p-2 bg-neon-blue/10 rounded-lg">
              <span className="material-symbols-outlined text-neon-blue">developer_board</span>
            </div>
          </div>
          <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <div className="bg-neon-blue h-full" style={{ width: `${(memoryUsed / memoryTotal) * 100}%` }}></div>
          </div>
          <div className="flex justify-between mt-3 text-xs text-slate-500">
            <span>缓存占用: 1.1 GB</span>
            <span className="text-primary">+0.4% 较昨日</span>
          </div>
        </div>
        <div style={{ flex: '1 1 0%', minWidth: '200px' }} className="glass-panel rounded-xl p-5 border-l-4 border-l-emerald-400">
          <div className="flex justify-between items-start mb-3">
            <div>
              <p className="text-slate-400 text-sm">网络带宽</p>
              <h4 className="text-2xl font-bold mt-1 tracking-tight">{networkSpeed} Mbps</h4>
            </div>
            <div className="p-2 bg-emerald-400/10 rounded-lg">
              <span className="material-symbols-outlined text-emerald-400">swap_vert</span>
            </div>
          </div>
          <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <div className="bg-emerald-400 h-full" style={{ width: '45%' }}></div>
          </div>
          <div className="flex justify-between mt-3 text-xs text-slate-500">
            <span>上传: 45Mbps / 下载: 79Mbps</span>
            <span className="text-green-400">+15% 实时</span>
          </div>
        </div>
      </div>

      {/* 通知推送配置 */}
      <div className="glass-panel rounded-xl p-5 mb-8">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <h3 className="text-base font-bold text-slate-100">通知推送配置 (Platforms)</h3>
            <span className="px-2 py-0.5 bg-primary/10 text-primary text-[9px] rounded uppercase font-bold tracking-wider">多平台支持</span>
          </div>
          <button className="text-xs text-primary hover:underline">管理 Webhook 节点</button>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
          {/* 飞书 */}
          <div style={{ flex: '1 1 0%', minWidth: '130px' }} className="glass-panel bg-white/5 border-primary/20 rounded-xl p-3 flex flex-col gap-2">
            <div className="flex justify-between items-start">
              <div className="size-7 bg-[#00D26A]/20 rounded-lg flex items-center justify-center text-[#00D26A]">
                <span className="material-symbols-outlined text-sm">send</span>
              </div>
              <div
                className={`flex h-4 w-7 items-center rounded-full p-0.5 cursor-pointer transition-colors ${
                  feishuEnabled ? 'bg-primary' : 'bg-slate-700'
                }`}
                onClick={() => setFeishuEnabled(!feishuEnabled)}
              >
                <div
                  className={`size-3 rounded-full bg-white shadow-sm transition-transform ${
                    feishuEnabled ? 'translate-x-3' : 'translate-x-0'
                  }`}
                />
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-200">飞书 (Feishu)</p>
              <p className="text-[9px] text-slate-500">状态: {feishuEnabled ? '已连接' : '未启用'}</p>
            </div>
          </div>
          {/* Telegram */}
          <div style={{ flex: '1 1 0%', minWidth: '130px' }} className="glass-panel bg-white/5 border-white/5 rounded-xl p-3 flex flex-col gap-2">
            <div className="flex justify-between items-start">
              <div className="size-7 bg-[#24A1DE]/20 rounded-lg flex items-center justify-center text-[#24A1DE]">
                <span className="material-symbols-outlined text-sm">rocket_launch</span>
              </div>
              <div
                className={`flex h-4 w-7 items-center rounded-full p-0.5 cursor-pointer ${
                  telegramEnabled ? 'bg-primary' : 'bg-slate-700'
                }`}
                onClick={() => setTelegramEnabled(!telegramEnabled)}
              >
                <div
                  className={`size-3 rounded-full bg-white shadow-sm transition-transform ${
                    telegramEnabled ? 'translate-x-3' : 'translate-x-0'
                  }`}
                />
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-200">Telegram</p>
              <p className="text-[9px] text-slate-500">状态: {telegramEnabled ? '已连接' : '未配置'}</p>
            </div>
          </div>
          {/* Slack */}
          <div style={{ flex: '1 1 0%', minWidth: '130px' }} className="glass-panel bg-white/5 border-white/5 rounded-xl p-3 flex flex-col gap-2">
            <div className="flex justify-between items-start">
              <div className="size-7 bg-[#4A154B]/20 rounded-lg flex items-center justify-center text-[#E01E5A]">
                <span className="material-symbols-outlined text-sm">tag</span>
              </div>
              <div
                className={`flex h-4 w-7 items-center rounded-full p-0.5 cursor-pointer ${
                  slackEnabled ? 'bg-primary' : 'bg-slate-700'
                }`}
                onClick={() => setSlackEnabled(!slackEnabled)}
              >
                <div
                  className={`size-3 rounded-full bg-white shadow-sm transition-transform ${
                    slackEnabled ? 'translate-x-3' : 'translate-x-0'
                  }`}
                />
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-200">Slack</p>
              <p className="text-[9px] text-slate-500">状态: {slackEnabled ? '已连接' : '未配置'}</p>
            </div>
          </div>
          {/* Custom Webhook */}
          <div style={{ flex: '1 1 0%', minWidth: '130px' }} className="glass-panel bg-white/5 border-white/5 rounded-xl p-3 flex flex-col gap-2">
            <div className="flex justify-between items-start">
              <div className="size-7 bg-slate-100/10 rounded-lg flex items-center justify-center text-slate-300">
                <span className="material-symbols-outlined text-sm">link</span>
              </div>
              <div
                className={`flex h-4 w-7 items-center rounded-full p-0.5 cursor-pointer ${
                  webhookEnabled ? 'bg-primary' : 'bg-slate-700'
                }`}
                onClick={() => setWebhookEnabled(!webhookEnabled)}
              >
                <div
                  className={`size-3 rounded-full bg-white shadow-sm transition-transform ${
                    webhookEnabled ? 'translate-x-3' : 'translate-x-0'
                  }`}
                />
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-200">Custom Webhook</p>
              <p className="text-[9px] text-slate-500">状态: {webhookEnabled ? '已启用' : '未启用'}</p>
            </div>
          </div>
          {/* Discord */}
          <div style={{ flex: '1 1 0%', minWidth: '130px' }} className="glass-panel bg-white/5 border-white/5 rounded-xl p-3 flex flex-col gap-2">
            <div className="flex justify-between items-start">
              <div className="size-7 bg-[#5865F2]/20 rounded-lg flex items-center justify-center text-[#5865F2]">
                <span className="material-symbols-outlined text-sm">forum</span>
              </div>
              <div
                className={`flex h-4 w-7 items-center rounded-full p-0.5 cursor-pointer ${
                  discordEnabled ? 'bg-primary' : 'bg-slate-700'
                }`}
                onClick={() => setDiscordEnabled(!discordEnabled)}
              >
                <div
                  className={`size-3 rounded-full bg-white shadow-sm transition-transform ${
                    discordEnabled ? 'translate-x-3' : 'translate-x-0'
                  }`}
                />
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-200">Discord</p>
              <p className="text-[9px] text-slate-500">状态: {discordEnabled ? '已连接' : '未配置'}</p>
            </div>
          </div>
        </div>
      </div>

      {/* 活跃会话表格 */}
      <div className="glass-panel rounded-xl overflow-hidden">
        <div className="px-5 py-3 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h3 className="text-sm font-bold">活跃会话</h3>
            <span className="px-2 py-0.5 bg-slate-800 text-slate-400 text-[9px] rounded uppercase">{activeSessions.length}个进行中</span>
          </div>
          <button className="text-primary text-[11px] font-medium hover:underline flex items-center gap-1">
            查看全部 <span className="material-symbols-outlined text-xs">arrow_forward</span>
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-900/30 text-slate-500 text-[10px] uppercase tracking-wider">
              <tr>
                <th className="px-5 py-3 font-semibold">会话 ID</th>
                <th className="px-5 py-3 font-semibold">请求来源</th>
                <th className="px-5 py-3 font-semibold">使用模型</th>
                <th className="px-5 py-3 font-semibold">消耗 Token</th>
                <th className="px-5 py-3 font-semibold">持续时间</th>
                <th className="px-5 py-3 font-semibold">状态</th>
                <th className="px-5 py-3 font-semibold text-right">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {activeSessions.map((session) => (
                <tr key={session.id} className="hover:bg-white/5 transition-colors">
                  <td className="px-5 py-3 font-mono text-xs text-slate-300">{session.id}</td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-xs text-slate-500">
                        {session.source === 'WebApp-Frontend' ? 'api' : session.source === 'iOS-MobileApp' ? 'smartphone' : 'dns'}
                      </span>
                      <span className="text-xs">{session.source}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-xs">{session.model}</td>
                  <td className="px-5 py-3 text-xs">{session.tokens.toLocaleString()}</td>
                  <td className="px-5 py-3 text-xs">{session.duration}</td>
                  <td className="px-5 py-3">
                    <span className={`flex items-center gap-1.5 text-xs ${
                      session.status === 'processing' ? 'text-emerald-400' :
                      session.status === 'queued' ? 'text-neon-blue' :
                      'text-primary'
                    }`}>
                      <span className={`size-1.5 rounded-full ${
                        session.status === 'processing' ? 'bg-emerald-400 animate-pulse' :
                        session.status === 'queued' ? 'bg-neon-blue' :
                        'bg-primary'
                      }`}></span>
                      {session.status === 'processing' ? '处理中' : session.status === 'queued' ? '已排队' : '流式响应'}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-right">
                    <button className="text-slate-500 hover:text-red-400 transition-colors">
                      <span className="material-symbols-outlined text-sm">cancel</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ControlPanel;