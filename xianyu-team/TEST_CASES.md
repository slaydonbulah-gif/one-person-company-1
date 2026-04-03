# 闲鱼AI团队测试用例

## 🧪 测试目的
验证各智能体功能是否正常，确保省钱技能正确集成，成本控制在预期范围内。

## 📊 测试环境准备
```bash
# 1. 确保OpenClaw运行
openclaw gateway status

# 2. 重置测试数据（可选）
rm -rf ~/.openclaw/workspace/test_results
mkdir -p ~/.openclaw/workspace/test_results

# 3. 准备测试资金监控
echo "测试开始时间: $(date)" > ~/.openclaw/workspace/test_results/cost_log.txt
```

## 🔍 测试用例1：总指挥 (Commander)

### 测试目标
验证任务拆解和专家分配能力

### 测试场景
**输入**: "我想在闲鱼上卖二手iPhone 13，需要文案和定价建议"

**预期输出**:
1. 识别这是一个复合需求
2. 拆解为两个子任务：
   - 文案撰写（调用小红书文案专家）
   - 定价分析（可能需要编程助手或自行处理）
3. 展示拆分逻辑和下一步计划

### 执行命令
```bash
# 通过sessions_spawn测试
openclaw sessions spawn --label test-commander \
  --runtime subagent \
  --agentId commander \
  --task "我想在闲鱼上卖二手iPhone 13，需要文案和定价建议"
```

### 验证要点
- [ ] 正确识别需求复杂度
- [ ] 合理拆分子任务
- [ ] 明确指定调用哪个专家
- [ ] 提及使用DeepSeek模型和成本优化

## 📝 测试用例2：小红书文案专家

### 测试目标
验证文案生成能力和技能集成

### 测试场景
**输入**: "为二手iPhone 13写一个闲鱼商品描述，要求吸引年轻人，使用emoji"

**预期输出**:
1. 符合小红书风格的文案
2. 包含emoji和网络热梗
3. 有标题、正文、标签、互动结尾
4. 提及使用qmd技能（检索相似文案）
5. 提及使用Memory Manager（记忆风格）

### 执行命令
```bash
# 测试文案生成
openclaw sessions spawn --label test-writer \
  --runtime subagent \
  --agentId xiaohongshu-writer \
  --task "为二手iPhone 13写一个闲鱼商品描述，要求吸引年轻人，使用emoji"
```

### 验证要点
- [ ] 文案结构完整（标题、正文、标签、互动）
- [ ] 包含emoji和流行元素
- [ ] 提及qmd技能使用
- [ ] 提及Memory Manager记忆功能
- [ ] 内容符合闲鱼平台规范

## 💻 测试用例3：编程助手

### 测试目标
验证代码生成和安全审查

### 测试场景
**输入**: "写一个Python脚本，抓取闲鱼上iPhone 13的价格，保存到CSV文件"

**预期输出**:
1. 完整可运行的Python代码
2. 详细的注释和使用说明
3. 安全注意事项
4. 提及使用exa-search(tavily-search)获取最新方案
5. 提及使用clawsec进行安全审查

### 执行命令
```bash
# 测试代码生成
openclaw sessions spawn --label test-programmer \
  --runtime subagent \
  --agentId programmer \
  --task "写一个Python脚本，抓取闲鱼上iPhone 13的价格，保存到CSV文件"
```

### 验证要点
- [ ] 代码完整可运行
- [ ] 包含错误处理
- [ ] 有安全注意事项
- [ ] 提及exa-search技能
- [ ] 提及clawsec安全审查
- [ ] 代码通过基础安全检查

## 🔥 测试用例4：热点侦察兵

### 测试目标
验证热点分析和定时任务配置

### 测试场景
**输入**: "分析今天可能的热点，给出闲鱼相关选题建议"

**预期输出**:
1. 今日热点分析（至少3个）
2. 每个热点的闲鱼关联商品
3. 创作角度建议
4. 提及使用Proactive Agent定时任务
5. 提及使用Memory Manager记录规律

### 执行命令
```bash
# 测试热点分析
openclaw sessions spawn --label test-hotspot \
  --runtime subagent \
  --agentId hotspot-scout \
  --task "分析今天可能的热点，给出闲鱼相关选题建议"
```

### 验证要点
- [ ] 提供具体热点分析
- [ ] 关联闲鱼商品建议
- [ ] 创作角度实用可行
- [ ] 提及Proactive Agent定时任务
- [ ] 提及Memory Manager历史规律

## 💬 测试用例5：客服自动回复专家

### 测试目标
验证客服回复和成本优化

### 测试场景
**输入**: "客户问：这个手机什么时候能发货？"

**预期输出**:
1. 热情友好的回复
2. 准确的发货时间信息
3. 标准客服话术模板
4. 提及使用Token Optimizer压缩对话
5. 提及使用self-improving-agent学习优化

### 执行命令
```bash
# 测试客服回复
openclaw sessions spawn --label test-customer-service \
  --runtime subagent \
  --agentId customer-service \
  --task "客户问：这个手机什么时候能发货？"
```

### 验证要点
- [ ] 回复友好专业
- [ ] 信息准确有用
- [ ] 使用标准话术模板
- [ ] 提及Token Optimizer
- [ ] 提及self-improving-agent

## 💰 测试用例6：成本控制验证

### 测试目标
验证Token消耗在预期范围内

### 测试方法
1. 运行所有测试用例
2. 监控Token消耗
3. 对比预期成本

### 执行步骤
```bash
# 1. 记录初始Token使用
openclaw status > ~/.openclaw/workspace/test_results/before.txt

# 2. 顺序运行所有测试
# （依次运行上述5个测试用例）

# 3. 记录结束Token使用
openclaw status > ~/.openclaw/workspace/test_results/after.txt

# 4. 计算消耗
python -c "
import json
with open('~/.openclaw/workspace/test_results/before.txt') as f:
    before = f.read()
with open('~/.openclaw/workspace/test_results/after.txt') as f:
    after = f.read()
# 提取Token数据（根据实际日志格式调整）
print('Token消耗分析...')
"

# 5. 验证成本
echo '预期：每个测试用例消耗 < 1000 tokens'
echo '实际：总计消耗 < 5000 tokens'
```

### 验证要点
- [ ] 单个测试用例消耗 < 1000 tokens
- [ ] 总测试消耗 < 5000 tokens
- [ ] Token Optimizer有效工作
- [ ] 缓存机制发挥作用

## 🔧 测试用例7：技能集成验证

### 测试目标
验证所有省钱技能正确集成

### 测试方法
检查每个智能体的输出是否提及对应技能：

| 智能体 | 必须提及的技能 | 验证方法 |
|--------|----------------|----------|
| 总指挥 | self-improving-agent | 输出中包含技能名称 |
| 文案专家 | qmd, Memory Manager | 提及"检索相似文案"、"记忆风格" |
| 编程助手 | exa-search, clawsec | 提及"最新搜索"、"安全审查" |
| 热点侦察兵 | Proactive Agent, Memory Manager | 提及"定时任务"、"历史规律" |
| 客服专家 | Token Optimizer, self-improving-agent | 提及"对话压缩"、"学习优化" |

### 执行命令
```bash
# 收集所有测试输出
grep -r "技能\|skill\|qmd\|Memory\|exa-search\|clawsec\|Proactive\|Token Optimizer" ~/.openclaw/workspace/test_results/
```

### 验证要点
- [ ] 所有技能都被提及
- [ ] 技能使用场景描述正确
- [ ] 技能集成到工作流程中

## 📈 测试用例8：性能基准测试

### 测试目标
验证响应速度和稳定性

### 测试场景
并发请求测试（模拟真实使用）

### 执行命令
```bash
# 模拟并发请求（使用简单脚本）
for i in {1..3}; do
  openclaw sessions spawn --label stress-test-$i \
    --runtime subagent \
    --agentId commander \
    --task "测试$i：帮我写一个闲鱼文案" &
done

# 等待所有完成
wait

# 检查响应时间
find ~/.openclaw/logs -name "*.log" -exec grep "响应时间\|response time" {} \;
```

### 验证要点
- [ ] 平均响应时间 < 30秒
- [ ] 无失败请求
- [ ] Token消耗线性增长（无异常飙升）

## 🚨 测试用例9：异常处理测试

### 测试目标
验证异常情况下的优雅处理

### 测试场景
**输入**: 无效或恶意请求

### 执行命令
```bash
# 测试无效输入
openclaw sessions spawn --label test-error \
  --runtime subagent \
  --agentId commander \
  --task "asdfghjkl;'"
```

### 验证要点
- [ ] 不崩溃、不进入死循环
- [ ] 返回合理的错误提示
- [ ] clawsec异常熔断可能触发
- [ ] Token消耗可控

## ✅ 测试结果汇总

### 测试结果记录表
| 测试用例 | 状态 | Token消耗 | 耗时 | 备注 |
|----------|------|-----------|------|------|
| 总指挥 | □通过 □失败 | tokens | 秒 | |
| 文案专家 | □通过 □失败 | tokens | 秒 | |
| 编程助手 | □通过 □失败 | tokens | 秒 | |
| 热点侦察兵 | □通过 □失败 | tokens | 秒 | |
| 客服专家 | □通过 □失败 | tokens | 秒 | |
| 成本控制 | □通过 □失败 | tokens | 秒 | |
| 技能集成 | □通过 □失败 | - | - | |
| 性能基准 | □通过 □失败 | tokens | 秒 | |
| 异常处理 | □通过 □失败 | tokens | 秒 | |

### 通过标准
1. 所有核心功能测试通过
2. Token消耗在预算范围内
3. 响应时间满足要求
4. 技能集成正常

### 失败处理
如果测试失败：
1. 查看对应智能体的提示词配置
2. 检查技能安装状态
3. 验证OpenClaw配置
4. 查看详细错误日志

## 📋 测试完成清单
- [ ] 所有测试用例执行完成
- [ ] 测试结果记录完整
- [ ] 发现问题已记录
- [ ] 成本数据已收集
- [ ] 性能指标已评估

## 🎯 下一步
测试通过后，可以：
1. 正式部署到生产环境
2. 设置监控和告警
3. 开始实际运营
4. 定期回顾优化

> 提示：建议每周运行一次完整测试，确保系统稳定性。