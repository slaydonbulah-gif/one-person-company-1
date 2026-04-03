# OpenClaw网关检查

## 🔍 检查目的
确保OpenClaw网关正常运行，端口监听正常，进程健康，为AI实例提供稳定的通信基础。

## 📝 检查步骤
### 步骤1: 检查端口监听状态
- **命令**: `netstat -ano | findstr :18789`
- **预期输出**: 
  ```
  TCP    127.0.0.1:18789        0.0.0.0:0              LISTENING       [PID]
  TCP    [::1]:18789            [::]:0                 LISTENING       [PID]
  ```
- **异常判断**: 
  - 无输出: 端口未监听
  - 状态不是LISTENING: 连接异常
  - 多个进程监听同一端口: 冲突

### 步骤2: 检查进程状态
- **命令**: `tasklist /fi "PID eq [PID]"` 或 `tasklist | findstr ClawX`
- **预期输出**: 
  ```
  映像名称                       PID 会话名              会话#       内存使用
  ========================= ======== ================ =========== ============
  ClawX.exe                     [PID] Console                    1   300,000+ K
  ```
- **异常判断**:
  - 进程不存在: 网关未运行
  - 内存使用异常高: 可能内存泄漏
  - 多个ClawX进程: 可能未正常关闭

### 步骤3: 检查进程详细信息
- **命令**: `wmic process where processid=[PID] get commandline,caption,executablepath`
- **预期输出**: 显示完整的命令行参数和可执行路径
- **异常判断**:
  - 命令行参数缺失: 配置不正确
  - 路径异常: 可能被篡改或损坏

### 步骤4: 检查网关日志
- **命令**: `dir "C:\Users\win\.openclaw\logs"` 或查看最新日志
- **预期输出**: 存在日志文件，无错误记录
- **异常判断**:
  - 日志目录不存在: 配置问题
  - 错误日志过多: 运行异常
  - 日志文件异常大: 可能循环日志失效

### 步骤5: 简单连通性测试
- **命令**: `curl -s http://127.0.0.1:18789/health` 或 `Invoke-WebRequest -Uri "http://127.0.0.1:18789"`
- **预期输出**: HTTP响应或连接成功
- **异常判断**:
  - 连接失败: 网关未响应
  - HTTP错误: 网关异常

## ✅ 正常状态指标
- **端口监听**: 127.0.0.1:18789 和 [::1]:18789 双栈监听
- **进程状态**: 单个ClawX.exe进程，内存使用300-500MB
- **进程健康**: 无崩溃记录，正常响应
- **日志状态**: 正常记录，无大量错误
- **连通性**: 本地HTTP访问正常

## ⚠️ 异常处理
### 异常1: 端口未监听
- **可能原因**: 
  1. 网关进程未启动
  2. 进程启动失败
  3. 端口被占用
  4. 配置错误
- **解决方案**: 
  1. 启动网关: `start_fixed_session.ps1`
  2. 检查端口占用: `netstat -ano | findstr :18789`
  3. 检查配置文件: `openclaw.json`
- **验证方法**: 重新检查端口监听状态

### 异常2: 进程不存在
- **可能原因**:
  1. 进程崩溃退出
  2. 被用户或系统结束
  3. 启动失败
- **解决方案**:
  1. 重启网关进程
  2. 检查系统事件日志
  3. 查看崩溃转储文件
- **验证方法**: 检查进程列表确认进程运行

### 异常3: 内存使用异常
- **可能原因**:
  1. 内存泄漏
  2. 处理大量请求
  3. 缓存未清理
- **解决方案**:
  1. 重启进程释放内存
  2. 检查请求日志
  3. 调整内存配置
- **验证方法**: 监控内存使用趋势

### 异常4: 多个网关进程
- **可能原因**:
  1. 前次进程未正常退出
  2. 重复启动
  3. 脚本错误
- **解决方案**:
  1. 结束所有相关进程
  2. 重新启动单一进程
  3. 检查启动脚本逻辑
- **验证方法**: 确认只有一个网关进程

### 异常5: 日志错误过多
- **可能原因**:
  1. 配置错误
  2. 依赖服务异常
  3. 权限问题
- **解决方案**:
  1. 检查错误日志内容
  2. 验证配置正确性
  3. 检查权限设置
- **验证方法**: 查看具体错误信息并修复

## 📊 检查频率建议
- **高频检查**: 每次AI实例启动时
- **中频检查**: 每日工作开始和结束时
- **低频检查**: 每周全面检查一次
- **事件触发**: 用户报告无响应时立即检查

## 🔄 检查脚本示例
```powershell
# 网关健康检查脚本
$port = 18789
$processName = "ClawX"

Write-Host "=== OpenClaw网关健康检查 ===" -ForegroundColor Cyan
Write-Host "检查时间: $(Get-Date)"

# 1. 检查端口监听
Write-Host "`n1. 检查端口 $port 监听状态..." -ForegroundColor Yellow
$portCheck = netstat -ano | findstr ":$port"
if ($portCheck) {
    Write-Host "   ✅ 端口监听正常" -ForegroundColor Green
    $pidMatch = $portCheck | Select-String "LISTENING\s+(\d+)"
    if ($pidMatch) {
        $gatewayPid = $pidMatch.Matches.Groups[1].Value
        Write-Host "   ℹ️ 网关PID: $gatewayPid"
    }
} else {
    Write-Host "   ❌ 端口未监听" -ForegroundColor Red
}

# 2. 检查进程状态
Write-Host "`n2. 检查 $processName 进程状态..." -ForegroundColor Yellow
$processes = Get-Process -Name $processName -ErrorAction SilentlyContinue
if ($processes) {
    $processCount = $processes.Count
    Write-Host "   ✅ 找到 $processCount 个进程" -ForegroundColor Green
    foreach ($proc in $processes) {
        $memoryMB = [math]::Round($proc.WorkingSet64 / 1MB, 2)
        Write-Host "   ℹ️ PID: $($proc.Id), 内存: ${memoryMB}MB, 启动时间: $($proc.StartTime)"
    }
} else {
    Write-Host "   ❌ 进程不存在" -ForegroundColor Red
}

# 3. 检查日志目录
Write-Host "`n3. 检查日志目录..." -ForegroundColor Yellow
$logPath = "C:\Users\win\.openclaw\logs"
if (Test-Path $logPath) {
    $logFiles = Get-ChildItem $logPath -File
    Write-Host "   ✅ 日志目录存在，有 $($logFiles.Count) 个文件" -ForegroundColor Green
    $latestLog = $logFiles | Sort-Object LastWriteTime -Descending | Select-Object -First 1
    Write-Host "   ℹ️ 最新日志: $($latestLog.Name), 修改时间: $($latestLog.LastWriteTime)"
} else {
    Write-Host "   ⚠️ 日志目录不存在" -ForegroundColor Yellow
}

# 4. 简单连通性测试
Write-Host "`n4. 连通性测试..." -ForegroundColor Yellow
try {
    $response = Invoke-WebRequest -Uri "http://127.0.0.1:$port" -TimeoutSec 3 -ErrorAction Stop
    Write-Host "   ✅ 连通性正常 (HTTP $($response.StatusCode))" -ForegroundColor Green
} catch {
    Write-Host "   ❌ 连通性失败: $_" -ForegroundColor Red
}

Write-Host "`n=== 检查完成 ===" -ForegroundColor Cyan
```

## 📈 检查记录表
| 检查时间 | 端口状态 | 进程状态 | 内存使用 | 连通性 | 检查者 | 备注 |
|----------|----------|----------|----------|--------|--------|------|
| 2026-03-17 11:17 | ❌ 异常 | PID变化 | 正常 | 失败 | 用户报告 | 网关无响应，需重启 |
| 2026-03-17 11:30 | ✅ 正常 | PID 8356 | 357MB | 正常 | 指挥官 | 重启后正常 |

## 🎯 优化建议
1. **自动化检查**: 将检查脚本设置为定时任务
2. **预警机制**: 异常时自动通知用户
3. **健康面板**: 开发可视化的健康状态面板
4. **性能基准**: 建立正常性能基准，异常时对比
5. **趋势分析**: 记录历史数据，分析趋势和模式

## 🔗 相关资源
- [故障排除/OpenClaw无响应.md](../故障排除/OpenClaw无响应.md)
- [工具脚本/网关健康检查.ps1](../工具脚本/网关健康检查.ps1)
- [最佳实践/系统监控最佳实践.md](../最佳实践/系统监控最佳实践.md)

## 🔄 最后更新
- **更新时间**: 2026-03-17 11:35 GMT+8
- **更新者**: 指挥官
- **使用次数**: 2次 (基于实际使用记录)
- **成功率**: 100% (有效识别问题)
- **Token节省**: 每次检查可节省约200-400 Token (避免重新设计检查方案)

---
**检查重要性**: 🔥 关键 (网关是AI通信基础)  
**检查复杂度**: ⚠️ 中等 (需要多项检查组合)  
**自动化潜力**: ✅ 高 (适合脚本自动化)  
**改进方向**: 增加更多健康指标，实现预测性维护  
**下次优化**: 2026-03-24 (每周优化一次)