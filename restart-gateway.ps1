# OpenClaw网关自动重启脚本 - 每10分钟重启一次
# 保存为: restart-gateway.ps1
# 运行方式: powershell -ExecutionPolicy Bypass -File "restart-gateway.ps1"

# 配置
$CheckIntervalSeconds = 600  # 10分钟 = 600秒
$GatewayPort = 18789
$LogFile = "gateway-restart.log"

function Write-Log {
    param([string]$Message)
    $Timestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
    $LogMessage = "[$Timestamp] $Message"
    Write-Host $LogMessage
    Add-Content -Path $LogFile -Value $LogMessage
}

function Test-Gateway {
    try {
        # 尝试连接网关的WebSocket端口
        $Test = Test-NetConnection -ComputerName 127.0.0.1 -Port $GatewayPort -WarningAction SilentlyContinue -ErrorAction SilentlyContinue
        return $Test.TcpTestSucceeded
    }
    catch {
        return $false
    }
}

function Restart-Gateway {
    Write-Log "正在重启OpenClaw网关..."
    
    # 1. 停止网关
    Write-Log "停止网关服务..."
    openclaw gateway stop 2>$null
    Start-Sleep -Seconds 2
    
    # 2. 确保相关进程被终止
    $Processes = Get-Process -Name node -ErrorAction SilentlyContinue | Where-Object {
        $_.CommandLine -like "*openclaw*gateway*"
    }
    
    if ($Processes) {
        Write-Log "发现$($Processes.Count)个相关进程，正在终止..."
        $Processes | Stop-Process -Force
        Start-Sleep -Seconds 3
    }
    
    # 3. 启动网关
    Write-Log "启动网关服务..."
    openclaw gateway start 2>$null
    Start-Sleep -Seconds 5
    
    # 4. 验证启动
    $Retries = 0
    $MaxRetries = 10
    
    while ($Retries -lt $MaxRetries) {
        if (Test-Gateway) {
            Write-Log "✅ 网关启动成功，监听端口: $GatewayPort"
            return $true
        }
        Write-Log "等待网关启动 ($($Retries+1)/$MaxRetries)..."
        Start-Sleep -Seconds 2
        $Retries++
    }
    
    Write-Log "❌ 网关启动失败，请手动检查"
    return $false
}

# 主循环
Write-Log "=== OpenClaw网关自动重启脚本启动 ==="
Write-Log "检查间隔: $CheckIntervalSeconds 秒"
Write-Log "网关端口: $GatewayPort"
Write-Log "日志文件: $LogFile"

$CycleCount = 0

while ($true) {
    $CycleCount++
    Write-Log "--- 第 $CycleCount 次检查 ---"
    
    # 检查网关状态
    if (Test-Gateway) {
        Write-Log "✅ 网关运行正常"
    } else {
        Write-Log "❌ 网关无响应，正在重启..."
        Restart-Gateway
    }
    
    # 显示下一次检查时间
    $NextCheck = (Get-Date).AddSeconds($CheckIntervalSeconds).ToString("HH:mm:ss")
    Write-Log "下一次检查: $NextCheck"
    
    # 等待
    Start-Sleep -Seconds $CheckIntervalSeconds
}