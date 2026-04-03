# OpenClaw开机自启动设置脚本
# 解决窗口重启失忆问题 + 自动启动固定会话
# 创建时间: 2026-03-17 09:55 GMT+8

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  OpenClaw开机自启动设置脚本" -ForegroundColor Cyan
Write-Host "  解决窗口重启失忆问题 + 自动启动" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# 检查管理员权限
$isAdmin = ([Security.Principal.WindowsPrincipal] [Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole] "Administrator")

if (-not $isAdmin) {
    Write-Host "⚠️ 需要管理员权限创建开机任务" -ForegroundColor Yellow
    Write-Host "请右键点击此脚本，选择'以管理员身份运行'" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "备选方案: 将使用启动文件夹方式（无需管理员）" -ForegroundColor Gray
    
    # 启动文件夹方式
    $startupFolder = [Environment]::GetFolderPath('Startup')
    $shortcutPath = Join-Path $startupFolder "OpenClaw固定会话.lnk"
    
    $WshShell = New-Object -ComObject WScript.Shell
    $Shortcut = $WshShell.CreateShortcut($shortcutPath)
    $Shortcut.TargetPath = "powershell.exe"
    $Shortcut.Arguments = "-WindowStyle Hidden -ExecutionPolicy Bypass -File `"$PSScriptRoot\start_fixed_session.ps1`""
    $Shortcut.WorkingDirectory = $PSScriptRoot
    $Shortcut.Description = "OpenClaw固定会话启动，解决窗口失忆问题"
    $Shortcut.Save()
    
    Write-Host "✅ 启动文件夹快捷方式已创建" -ForegroundColor Green
    Write-Host "位置: $shortcutPath" -ForegroundColor Green
    Write-Host "下次开机将自动启动固定会话" -ForegroundColor Green
} else {
    Write-Host "✅ 检测到管理员权限，创建Windows任务计划" -ForegroundColor Green
    
    # 任务计划方式（更可靠）
    $taskName = "OpenClaw固定会话自启动"
    $scriptPath = Join-Path $PSScriptRoot "start_fixed_session.ps1"
    
    # 删除现有任务（如果存在）
    try {
        schtasks /Delete /TN $taskName /F 2>$null
        Write-Host "已删除现有任务" -ForegroundColor Gray
    } catch {
        # 任务不存在，继续
    }
    
    # 创建新任务
    $action = New-ScheduledTaskAction -Execute "powershell.exe" -Argument "-WindowStyle Hidden -ExecutionPolicy Bypass -File `"$scriptPath`""
    $trigger = New-ScheduledTaskTrigger -AtStartup
    $principal = New-ScheduledTaskPrincipal -UserId "SYSTEM" -LogonType ServiceAccount -RunLevel Highest
    $settings = New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -StartWhenAvailable -RestartCount 3 -RestartInterval (New-TimeSpan -Minutes 1)
    
    try {
        Register-ScheduledTask -TaskName $taskName -Action $action -Trigger $trigger -Principal $principal -Settings $settings -Description "OpenClaw固定会话启动，解决窗口失忆问题" -Force
        Write-Host "✅ Windows任务计划创建成功" -ForegroundColor Green
        Write-Host "任务名称: $taskName" -ForegroundColor Green
        Write-Host "触发条件: 开机启动" -ForegroundColor Green
        Write-Host "执行脚本: $scriptPath" -ForegroundColor Green
    } catch {
        Write-Host "❌ 任务计划创建失败，使用启动文件夹方式" -ForegroundColor Red
        # 回退到启动文件夹方式
        $startupFolder = [Environment]::GetFolderPath('Startup')
        $shortcutPath = Join-Path $startupFolder "OpenClaw固定会话.lnk"
        
        $WshShell = New-Object -ComObject WScript.Shell
        $Shortcut = $WshShell.CreateShortcut($shortcutPath)
        $Shortcut.TargetPath = "powershell.exe"
        $Shortcut.Arguments = "-WindowStyle Hidden -ExecutionPolicy Bypass -File `"$scriptPath`""
        $Shortcut.WorkingDirectory = $PSScriptRoot
        $Shortcut.Description = "OpenClaw固定会话启动，解决窗口失忆问题"
        $Shortcut.Save()
        
        Write-Host "✅ 启动文件夹快捷方式已创建" -ForegroundColor Green
        Write-Host "位置: $shortcutPath" -ForegroundColor Green
    }
}

Write-Host ""
Write-Host "🎯 自启动设置完成" -ForegroundColor Cyan
Write-Host "下次开机时将自动:" -ForegroundColor Cyan
Write-Host "1. 停止现有ClawX进程" -ForegroundColor White
Write-Host "2. 启动固定会话网关 (会话ID: fixed-main-session-20260317)" -ForegroundColor White
Write-Host "3. 验证端口18789状态" -ForegroundColor White
Write-Host "4. 确保会话连续性，解决失忆问题" -ForegroundColor White

Write-Host ""
Write-Host "📋 重要提示:" -ForegroundColor Yellow
Write-Host "- 无论您在哪里聊天（飞书、微信等），都会连接到同一个网关" -ForegroundColor White
Write-Host "- 会话ID固定，记忆不会丢失" -ForegroundColor White
Write-Host "- 资金紧急状态: 最后24-48小时开发时间" -ForegroundColor Red
Write-Host "- 必须立即继续聊天界面开发（收入验证核心）" -ForegroundColor Red

Write-Host ""
Write-Host "🔧 手动启动方式（如需）:" -ForegroundColor Gray
Write-Host "右键点击 start_fixed_session.ps1 → '使用PowerShell运行'" -ForegroundColor Gray

Write-Host ""
Write-Host "按任意键退出..." -ForegroundColor Gray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")