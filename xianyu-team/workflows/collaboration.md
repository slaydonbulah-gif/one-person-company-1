# 闲鱼AI团队协作流程

## 🔄 团队协作架构

```
用户请求
    ↓
总指挥 (Commander)
    ├── 文案需求 → 小红书文案专家
    ├── 编程需求 → 编程助手
    ├── 热点需求 → 热点侦察兵
    └── 客服需求 → 客服自动回复专家
    ↓
结果整合 → 用户
```

## 📋 任务传递规范

### 1. 总指挥接收任务
**输入**: 用户原始需求
**处理**: 
1. 分析需求复杂度
2. 拆解为子任务
3. 分配对应专家
4. 传递任务上下文

**输出格式**:
```json
{
  "task_id": "任务ID",
  "original_request": "用户原始请求",
  "sub_tasks": [
    {
      "type": "文案撰写",
      "expert": "xiaohongshu-writer",
      "description": "具体任务描述",
      "requirements": "特殊要求"
    }
  ],
  "context": "共享上下文信息",
  "deadline": "截止时间（可选）"
}
```

### 2. 专家接收任务
**输入**: 总指挥分配的任务
**处理**:
1. 确认任务理解
2. 调用相关技能
3. 执行具体工作
4. 返回结果

**输出格式**:
```json
{
  "task_id": "对应任务ID",
  "expert": "专家名称",
  "result": "工作成果",
  "metadata": {
    "skills_used": ["技能1", "技能2"],
    "token_usage": "估算Token消耗",
    "time_spent": "耗时",
    "cache_hit": "缓存命中情况"
  },
  "next_steps": "后续建议（可选）"
}
```

### 3. 结果整合
**输入**: 各专家返回结果
**处理**:
1. 整合各专家输出
2. 统一格式呈现
3. 添加总结建议
4. 返回给用户

## 🚀 典型协作场景

### 场景1：完整商品上架流程
**用户请求**: "我想在闲鱼上卖二手iPhone 13"

**协作流程**:
1. **总指挥**拆解任务:
   - 子任务1: 商品文案撰写 → 小红书文案专家
   - 子任务2: 价格分析建议 → 编程助手（数据分析）
   - 子任务3: 客服话术准备 → 客服专家

2. **并行执行**:
   - 文案专家生成商品描述
   - 编程助手分析市场价格
   - 客服专家准备标准回复

3. **结果整合**:
   ```markdown
   # iPhone 13闲鱼上架方案
   
   ## 📝 商品文案
   [文案专家生成的内容]
   
   ## 💰 定价建议
   [编程助手分析结果]
   - 建议价格: ¥XXXX
   - 市场对比: 低于平均价X%
   - 定价策略: [策略说明]
   
   ## 💬 客服准备
   [客服专家准备的标准回复]
   
   ## 🎯 上架建议
   - 最佳上架时间: [热点侦察兵建议]
   - 标签推荐: [热门标签]
   - 优化建议: [综合建议]
   ```

### 场景2：热点营销活动
**用户请求**: "蹭最近的热点卖相关商品"

**协作流程**:
1. **总指挥** → **热点侦察兵**: "分析今日热点"
2. **热点侦察兵**返回热点报告
3. **总指挥** → **文案专家**: "基于XX热点写营销文案"
4. **总指挥** → **编程助手**: "监控该热点商品价格"
5. **结果整合**为完整营销方案

### 场景3：客服自动化升级
**用户请求**: "优化客服回复效率"

**协作流程**:
1. **总指挥** → **客服专家**: "分析当前客服对话"
2. **客服专家**使用self-improving-agent学习优化
3. **编程助手**开发自动化分析工具
4. **文案专家**优化标准回复模板
5. **集成部署**新的客服系统

## 🔗 智能体间通信机制

### 1. 会话传递 (sessions_send)
```bash
# 总指挥调用文案专家
openclaw sessions_send --session hotspot-scout --message "生成今日热点报告"
```

### 2. 共享记忆 (Memory Manager)
所有智能体共享的记忆结构:
```
memory/
├── episodic/          # 时间线记忆
│   └── 2026-03-11-商品上架.md
├── semantic/          # 知识记忆
│   ├── 闲鱼规则.md
│   ├── iPhone知识.md
│   └── 营销技巧.md
└── procedural/        # 流程记忆
    ├── 商品上架流程.md
    ├── 热点营销流程.md
    └── 客服处理流程.md
```

### 3. 任务队列 (QUEUE.md)
中央任务队列协调工作:
```markdown
# 任务队列

## Ready
- [任务ID] 为XX商品写文案 @xiaohongshu-writer
- [任务ID] 分析XX价格趋势 @programmer

## In Progress
- [任务ID] 生成热点报告 @hotspot-scout

## Done
- [任务ID] 客服话术优化 @customer-service
```

## ⚙️ 协作配置设置

### 1. 共享工作空间
```bash
# 创建团队共享目录
mkdir -p ~/.openclaw/workspace/xianyu-team/shared
mkdir -p ~/.openclaw/workspace/xianyu-team/results
mkdir -p ~/.openclaw/workspace/xianyu-team/logs
```

### 2. 统一配置模板
创建 `~/.openclaw/agents/xianyu-team/config.json`:
```json
{
  "team": {
    "name": "闲鱼AI团队",
    "version": "1.0.0",
    "model": "custom-custombb/deepseek-reasoner"
  },
  "shared": {
    "memory_path": "~/.openclaw/workspace/xianyu-team/shared/memory",
    "results_path": "~/.openclaw/workspace/xianyu-team/results",
    "logs_path": "~/.openclaw/workspace/xianyu-team/logs"
  },
  "collaboration": {
    "timeout": 300,
    "retry_count": 3,
    "notification": true
  }
}
```

### 3. 监控面板
创建监控脚本 `monitor_team.sh`:
```bash
#!/bin/bash
echo "闲鱼AI团队运行状态"
echo "=================="
echo "1. 任务队列状态:"
cat ~/.openclaw/workspace/tasks/QUEUE.md | grep -E "(Ready|In Progress)" | wc -l
echo "2. Token消耗:"
openclaw status | grep "Tokens"
echo "3. 技能状态:"
ls ~/.openclaw/skills/ | wc -l
echo "4. 最近完成:"
find ~/.openclaw/workspace/xianyu-team/results -name "*.md" -mtime -1 | wc -l
```

## 🔄 异步协作模式

### 场景：长时间任务处理
1. **总指挥**创建任务并放入队列
2. **对应专家**从队列获取任务
3. **执行过程中**定期更新状态
4. **完成后**通知总指挥
5. **总指挥**整合结果并通知用户

### 任务状态流转
```
新建 → 就绪 → 进行中 → 完成/失败
      ↓         ↓
    分配专家   定期汇报
```

## 💡 协作优化建议

### 1. 并行化优化
- 独立任务尽量并行执行
- 依赖任务明确先后顺序
- 设置超时和重试机制

### 2. 成本分摊监控
```bash
# 各智能体成本统计
openclaw sessions list --format json | jq '.[] | select(.label | contains("xianyu")) | {label, tokens_in, tokens_out}'
```

### 3. 质量反馈循环
1. 用户对结果评分
2. 评分反馈给对应专家
3. 专家通过self-improving-agent学习
4. 优化后续输出质量

### 4. 负载均衡
- 监控各专家工作负载
- 自动分配任务给空闲专家
- 避免单点过载

## 🚨 异常协作处理

### 1. 专家无响应
**处理流程**:
1. 等待超时（默认5分钟）
2. 重试（最多3次）
3. 标记任务为阻塞
4. 通知总指挥处理
5. 可能分配给备用专家

### 2. 结果质量不达标
**处理流程**:
1. 总指挥评估结果质量
2. 不合格则返回修改意见
3. 专家重新处理
4. 记录学习点改进

### 3. 成本异常
**处理流程**:
1. 监控Token消耗异常
2. 自动暂停高消耗任务
3. 分析原因并优化
4. 人工审查后恢复

## 📊 协作效果评估

### 评估指标
| 指标 | 目标值 | 测量方法 |
|------|--------|----------|
| 任务完成率 | >95% | 完成数/总数 |
| 平均响应时间 | <5分钟 | 从分配到首次响应 |
| 用户满意度 | >4/5分 | 用户评分 |
| 成本效率 | <预期预算 | Token消耗/产出价值 |
| 协作效率 | >并行数/总数 | 并行任务比例 |

### 持续改进
1. **每周回顾**协作数据
2. **优化**任务分配算法
3. **调整**专家配置
4. **更新**协作流程

## 🎯 开始协作
现在你的闲鱼AI团队已经具备完整的协作能力。开始使用以下命令测试协作流程：

```bash
# 测试完整流程
./test_full_collaboration.sh

# 监控协作状态
./monitor_team.sh
```

记住：良好的协作是团队成功的关键！