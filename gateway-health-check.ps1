# OpenClaw网关健康检查脚本 - 开机启动版本
# 放置在启动文件夹中，每次登录时运行

# 配置
$GatewayPort = 18789
$LogFile = "$env:USERPROFILE\.openclaw\gateway-health.log"
$MaxLogSize = 1MB

# 限制日志文件大小
function Limit-LogSize {
    if (Test-Path $LogFile) {
        $LogSize = (Get-Item $LogFile).Length
        if ($LogSize -gt $MaxLogSize) {
            # 保留最近100行
            $Content = Get-Content $LogFile -Tail 100
            $Content | Set-Content $LogFile -Force
        }
    }
}

# 日志函数
function Write-Log {
    param([string]$Message)
    $Timestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
    $LogMessage = "[$Timestamp] $Message"
    
    # 输出到控制台（如果可见）
    Write-Host $LogMessage
    
    # 写入日志文件
    try {
        Add-Content -Path $LogFile -Value $LogMessage -Force
    } catch {
        # 如果无法写入日志文件，忽略错误
    }
}

# 检查网关状态
function Test-Gateway {
    try {
        # 方法1: 测试TCP连接
        $Result = Test-NetConnection -ComputerName 127.0.0.1 -Port $GatewayPort -WarningAction SilentlyContinue -ErrorAction SilentlyContinue
        if ($Result.TcpTestSucceeded) {
            return $true
        }
        
        # 方法2: 检查进程
        $GatewayProcess = Get-Process -Name node -ErrorAction SilentlyContinue | Where-Object {
            $_.CommandLine -like "*openclaw*gateway*"
        }
        
        return [bool]$GatewayProcess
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
    
    # 确保相关进程被终止
    $Processes = Get-Process -Name node -ErrorAction SilentlyContinue | Where-Object {
        $_.CommandLine -like "*openclaw*gateway*"
    }
    
    if ($Processes) {
        Write-Log "发现$($Processes.Count)个网关相关进程，正在终止..."
        $Processes | Stop-Process -Force
        Start-Sleep -Seconds 3
    }
    
    # 启动网关
    Write-Log "启动网关服务..."
    openclaw gateway start 2>$null
    Start-Sleep -Seconds 5
    
    # 验证启动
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

# 主程序
function Main {
    # 限制日志大小
    Limit-LogSize
    
    Write-Log "========================================"
    Write-Log "OpenClaw网关健康检查脚本启动"
    Write-Log "启动时间: $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')"
    Write-Log "网关端口: $GatewayPort"
    Write-Log "日志文件: $LogFile"
    Write-Log "========================================"
    
    # 检查网关状态
    if (Test-Gateway) {
        Write-Log "✅ 网关运行正常"
        
        # 获取进程信息
        $Process = Get-Process -Name node -ErrorAction SilentlyContinue | Where-Object {
            $_.CommandLine -like "*openclaw*gateway*"
        } | Select-Object -First 1
        
        if ($Process) {
            Write-Log "网关进程ID: $($Process.Id)"
            Write-Log "启动时间: $($Process.StartTime)"
        }
    } else {
        Write-Log "❌ 网关无响应，正在重启..."
        Restart-Gateway
    }
    
    Write-Log "健康检查完成"
    Write-Log "========================================"
    
    # 保持窗口打开几秒钟以便查看（如果窗口可见）
    Start-Sleep -Seconds 3
}

# 运行主程序
try {
    Main
} catch {
    $ErrorMessage = $_.Exception.Message
    Write-Log "❌ 脚本执行异常: $ErrorMessage"
}