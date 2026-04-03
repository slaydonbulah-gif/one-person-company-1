# OpenClaw网关自动重启脚本 - 简化版
# 每10分钟检查一次网关状态，如果失败则重启

param(
    [int]$CheckInterval = 600  # 检查间隔，默认10分钟（600秒）
)

# 配置
$GatewayPort = 18789
$LogFile = "gateway-auto-restart.log"
$ScriptStartTime = Get-Date -Format "yyyy-MM-dd HH:mm:ss"

# 日志函数
function Write-Log {
    param([string]$Message)
    $Timestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
    $LogMessage = "[$Timestamp] $Message"
    Write-Host $LogMessage
    Add-Content -Path $LogFile -Value $LogMessage -Force
}

# 检查网关状态
function Test-Gateway {
    try {
        $Result = Test-NetConnection -ComputerName 127.0.0.1 -Port $GatewayPort -WarningAction SilentlyContinue -ErrorAction SilentlyContinue
        return $Result.TcpTestSucceeded
    } catch {
        return $false
    }
}

# 重启网关
function Restart-Gateway {
    Write-Log "正在重启OpenClaw网关..."
    
    # 停止网关
    Write-Log "停止网关服务..."
    openclaw gateway stop 2>$null
    Start-Sleep -Seconds 2
    
    # 终止残留的node进程
    $GatewayProcesses = Get-Process -Name node -ErrorAction SilentlyContinue | Where-Object {
        $_.CommandLine -like "*openclaw*gateway*"
    }
    
    if ($GatewayProcesses) {
        Write-Log "发现$($GatewayProcesses.Count)个残留网关进程，正在终止..."
        $GatewayProcesses | Stop-Process -Force
        Start-Sleep -Seconds 3
    }
    
    # 启动网关
    Write-Log "启动网关服务..."
    openclaw gateway start 2>$null
    Start-Sleep -Seconds 5
    
    # 验证启动
    $MaxRetries = 10
    for ($i = 1; $i -le $MaxRetries; $i++) {
        if (Test-Gateway) {
            Write-Log "✅ 网关启动成功，监听端口: $GatewayPort"
            return $true
        }
        Write-Log "等待网关启动 ($i/$MaxRetries)..."
        Start-Sleep -Seconds 2
    }
    
    Write-Log "❌ 网关启动失败，请手动检查"
    return $false
}

# 主程序
Write-Log "========================================"
Write-Log "OpenClaw网关自动重启脚本启动"
Write-Log "启动时间: $ScriptStartTime"
Write-Log "检查间隔: $CheckInterval 秒 (约 $($CheckInterval/60) 分钟)"
Write-Log "日志文件: $LogFile"
Write-Log "========================================"

# 初始网关状态检查
if (Test-Gateway) {
    Write-Log "✅ 初始检查: 网关运行正常"
} else {
    Write-Log "❌ 初始检查: 网关无响应，正在重启..."
    Restart-Gateway
}

# 主循环
$CycleCount = 0
try {
    while ($true) {
        $CycleCount++
        Write-Log "--- 第 $CycleCount 次检查 ---"
        
        if (Test-Gateway) {
            Write-Log "✅ 网关运行正常"
        } else {
            Write-Log "❌ 网关无响应，正在重启..."
            Restart-Gateway
        }
        
        # 显示下一次检查时间
        $NextCheckTime = (Get-Date).AddSeconds($CheckInterval).ToString("HH:mm:ss")
        Write-Log "下一次检查: $NextCheckTime"
        
        # 等待
        Start-Sleep -Seconds $CheckInterval
    }
}
catch {
    Write-Log "❌ 脚本出现异常: $_"
    Write-Log "脚本已停止"
}