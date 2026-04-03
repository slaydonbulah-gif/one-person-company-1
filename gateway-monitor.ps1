# OpenClaw Gateway Auto-Restart Script
# 每10分钟检查一次网关状态

# 配置
$GatewayPort = 18789
$CheckInterval = 600  # 10分钟 = 600秒
$LogFile = "gateway-monitor.log"

# 初始化日志
$StartTime = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
"========================================" | Out-File -FilePath $LogFile -Append
"OpenClaw网关监控脚本启动 - $StartTime" | Out-File -FilePath $LogFile -Append
"检查间隔: $CheckInterval 秒" | Out-File -FilePath $LogFile -Append
"========================================" | Out-File -FilePath $LogFile -Append

# 检查网关状态函数
function Test-Gateway {
    try {
        $result = Test-NetConnection -ComputerName 127.0.0.1 -Port $GatewayPort -WarningAction SilentlyContinue -ErrorAction SilentlyContinue
        return $result.TcpTestSucceeded
    } catch {
        return $false
    }
}

# 重启网关函数
function Restart-Gateway {
    $timestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
    "$timestamp - 正在重启OpenClaw网关..." | Out-File -FilePath $LogFile -Append
    Write-Host "$timestamp - 正在重启OpenClaw网关..."
    
    # 停止网关
    openclaw gateway stop 2>$null
    Start-Sleep -Seconds 2
    
    # 查找并终止相关进程
    $nodeProcesses = Get-Process -Name node -ErrorAction SilentlyContinue
    foreach ($proc in $nodeProcesses) {
        if ($proc.CommandLine -like "*openclaw*gateway*") {
            "$timestamp - 终止进程 PID: $($proc.Id)" | Out-File -FilePath $LogFile -Append
            Stop-Process -Id $proc.Id -Force -ErrorAction SilentlyContinue
        }
    }
    Start-Sleep -Seconds 3
    
    # 启动网关
    openclaw gateway start 2>$null
    Start-Sleep -Seconds 5
    
    # 验证启动
    for ($i = 1; $i -le 10; $i++) {
        if (Test-Gateway) {
            "$timestamp - 网关启动成功，端口: $GatewayPort" | Out-File -FilePath $LogFile -Append
            Write-Host "$timestamp - 网关启动成功，端口: $GatewayPort"
            return $true
        }
        "$timestamp - 等待网关启动 ($i/10)..." | Out-File -FilePath $LogFile -Append
        Start-Sleep -Seconds 2
    }
    
    "$timestamp - 网关启动失败" | Out-File -FilePath $LogFile -Append
    Write-Host "$timestamp - 网关启动失败"
    return $false
}

# 主循环
$cycle = 0
while ($true) {
    $cycle++
    $timestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
    
    "$timestamp - 第 $cycle 次检查" | Out-File -FilePath $LogFile -Append
    Write-Host "$timestamp - 第 $cycle 次检查"
    
    if (Test-Gateway) {
        "$timestamp - 网关运行正常" | Out-File -FilePath $LogFile -Append
    } else {
        "$timestamp - 网关无响应，开始重启..." | Out-File -FilePath $LogFile -Append
        Write-Host "$timestamp - 网关无响应，开始重启..."
        Restart-Gateway
    }
    
    $nextCheck = (Get-Date).AddSeconds($CheckInterval).ToString("HH:mm:ss")
    "$timestamp - 下一次检查: $nextCheck" | Out-File -FilePath $LogFile -Append
    Write-Host "$timestamp - 下一次检查: $nextCheck"
    
    # 等待
    Start-Sleep -Seconds $CheckInterval
}