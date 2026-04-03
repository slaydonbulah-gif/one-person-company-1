# 闲鱼AI团队安装配置指南

## 📋 前置检查清单

在开始前，请确认已安装以下技能：
```bash
# 检查技能安装状态
clawhub list | grep -E "(token-optimizer|qmd|tavily-search|clawsec|memory-manager|agent-autonomy-kit|self-improving|auto-updater)"
```

## 🛠️ 手动操作步骤

### 第一步：技能验证与配置

#### 1. Token Optimizer配置
```bash
# 运行token-optimizer配置检查
cd ~/.openclaw/skills/token-optimizer-1.0.18
python cli.py analyze

# 预览优化建议
python cli.py optimize

# 应用优化配置（重要！）
python cli.py optimize --apply
```

#### 2. Memory Manager初始化
```bash
# 初始化记忆结构
~/.openclaw/skills/memory-manager-1.0.0/init.sh

# 迁移现有记忆文件（如果有）
~/.openclaw/skills/memory-manager-1.0.0/organize.sh
```

#### 3. qmd技能配置
```bash
# 为闲鱼项目创建索引
qmd collection add ~/.openclaw/workspace/xianyu-team --name xianyu
qmd update

# 验证索引状态
qmd status
```

#### 4. clawsec安全配置
```bash
# 启用安全监控钩子
cd ~/.openclaw/skills/clawsec-suite-0.1.4
node scripts/setup_advisory_hook.mjs

# 设置定时安全检查（可选）
node scripts/setup_advisory_cron.mjs --interval 6h
```

### 第二步：OpenClaw全局配置

#### 1. 修改心跳间隔（2小时一次）
需要编辑OpenClaw配置文件 `~/.openclaw/openclaw.json`：

```json
{
  "heartbeat": {
    "interval": 7200,  // 2小时（7200秒）
    "nightMode": {
      "enabled": true,
      "start": "00:00",
      "end": "08:00",
      "action": "sleep"  // 主动休眠
    }
  }
}
```

如果配置文件不存在，运行：
```bash
openclaw config set heartbeat.interval 7200
openclaw config set heartbeat.nightMode.enabled true
openclaw config set heartbeat.nightMode.start "00:00"
openclaw config set heartbeat.nightMode.end "08:00"
openclaw config set heartbeat.nightMode.action "sleep"
```

#### 2. 配置异常熔断功能
在 `~/.openclaw/openclaw.json` 中添加：

```json
{
  "clawsec": {
    "circuitBreaker": {
      "enabled": true,
      "maxLoops": 10,      // 最大循环次数
      "timeoutMs": 30000,  // 30秒超时
      "autoStop": true     // 检测到异常自动停止
    }
  }
}
```

#### 3. 设置默认模型为DeepSeek
```bash
openclaw config set agents.defaults.model.primary "custom-custombb/deepseek-reasoner"
```

### 第三步：智能体部署

#### 1. 创建智能体配置文件
为每个智能体创建独立的配置文件：

```bash
# 创建智能体配置目录
mkdir -p ~/.openclaw/agents/xianyu-team

# 复制提示词文件
cp xianyu-team/agents/*.md ~/.openclaw/agents/xianyu-team/
```

#### 2. 配置Proactive Agent定时任务
编辑 `HEARTBEAT.md` 文件，添加热点侦察兵定时任务：

```markdown
# 热点侦察兵 - 每日8点自动运行
## 任务: 每日热点分析
时间: 每天8:00 (北京时间)
触发命令: sessions_spawn --agent hotspot-scout --task "生成今日热点选题报告"
```

#### 3. 设置任务队列
创建任务队列文件 `~/.openclaw/workspace/tasks/QUEUE.md`：

```markdown
# 闲鱼AI团队任务队列

## Ready (待处理)
- [ ] 监控闲鱼商品价格
- [ ] 生成每日热点报告
- [ ] 优化客服话术

## In Progress (进行中)
- [ ] 

## Blocked (阻塞)
- [ ] 

## Done (已完成)
- [ ] 
```

### 第四步：测试环境验证

#### 1. 启动OpenClaw服务
```bash
openclaw gateway restart
```

#### 2. 测试各智能体功能
按照 `TEST_CASES.md` 文件逐一测试。

#### 3. 监控初始成本
```bash
openclaw status
```

注意观察Token消耗情况，确保在预期范围内。

## ⚙️ 高级配置（可选）

### 1. 成本预算设置
```bash
openclaw config set budgets.daily 5.00    # 每日预算5元
openclaw config set budgets.monthly 200.00 # 每月预算200元
```

### 2. 缓存配置优化
```bash
openclaw config set cache.enabled true
openclaw config set cache.ttl "1h"        # 缓存1小时
```

### 3. 监控与告警
配置Token消耗告警：
```json
{
  "alerts": {
    "tokenUsage": {
      "threshold": 100000,      // 10万token
      "action": "notify"        // 发送通知
    }
  }
}
```

## 🔧 故障排除

### 常见问题1：技能无法调用
**症状**: 智能体提示技能不存在
**解决**:
```bash
# 重新安装技能
clawhub reinstall token-optimizer
clawhub reinstall qmd
# ... 其他技能
```

### 常见问题2：Token消耗过高
**症状**: 成本超出预期
**解决**:
1. 检查Token Optimizer是否生效
2. 验证缓存配置
3. 调整心跳间隔

### 常见问题3：定时任务不执行
**症状**: Proactive Agent未按时运行
**解决**:
1. 检查系统时间（确保是北京时间）
2. 验证HEARTBEAT.md配置
3. 查看OpenClaw日志

## 📞 支持与帮助

### 配置验证命令
```bash
# 验证所有配置
openclaw config get heartbeat
openclaw config get agents.defaults.model
openclaw config get budgets

# 检查技能状态
ls -la ~/.openclaw/skills/
```

### 日志查看
```bash
# 实时查看日志
openclaw logs --follow

# 查看错误日志
openclaw logs --level error
```

### 紧急停止
如果成本失控：
```bash
# 停止所有智能体
openclaw agents stop --all

# 暂停OpenClaw服务
openclaw gateway stop
```

## ✅ 完成检查清单
- [ ] 所有技能安装并配置完成
- [ ] OpenClaw全局配置已更新
- [ ] 智能体提示词文件已部署
- [ ] 定时任务已设置
- [ ] 测试用例全部通过
- [ ] 成本监控已启用

## 🚀 完成部署
所有配置完成后，重启OpenClaw服务：

```bash
openclaw gateway restart
```

现在你的闲鱼AI团队已经准备就绪，可以开始自动化赚钱了！

> 注意：建议在低流量时段进行首次全流程测试，确保系统稳定。