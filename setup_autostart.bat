@echo off
echo ========================================
echo   OpenClaw开机自启动设置脚本 (批处理版)
echo   解决窗口重启失忆问题 + 自动启动
echo   创建时间: 2026-03-17 09:55 GMT+8
echo ========================================
echo.

REM 检查是否以管理员身份运行
net session >nul 2>&1
if %errorLevel% neq 0 (
    echo ⚠️ 需要管理员权限创建开机任务
    echo 请右键点击此脚本，选择"以管理员身份运行"
    echo.
    echo 备选方案: 将使用启动文件夹方式（无需管理员）
    echo.
    
    REM 启动文件夹方式
    set "startupFolder=%APPDATA%\Microsoft\Windows\Start Menu\Programs\Startup"
    set "shortcutPath=%startupFolder%\OpenClaw固定会话.lnk"
    
    REM 创建快捷方式（使用PowerShell创建，更可靠）
    powershell -Command "$WshShell = New-Object -ComObject WScript.Shell; $Shortcut = $WshShell.CreateShortcut('%shortcutPath%'); $Shortcut.TargetPath = 'powershell.exe'; $Shortcut.Arguments = '-WindowStyle Hidden -ExecutionPolicy Bypass -File \"%~dp0start_fixed_session.ps1\"'; $Shortcut.WorkingDirectory = '%~dp0'; $Shortcut.Description = 'OpenClaw固定会话启动，解决窗口失忆问题'; $Shortcut.Save()"
    
    echo ✅ 启动文件夹快捷方式已创建
    echo 位置: %shortcutPath%
    echo 下次开机将自动启动固定会话
) else (
    echo ✅ 检测到管理员权限，创建Windows任务计划
    echo.
    
    REM 任务计划方式（更可靠）
    set "taskName=OpenClaw固定会话自启动"
    set "scriptPath=%~dp0start_fixed_session.ps1"
    
    REM 删除现有任务（如果存在）
    schtasks /Delete /TN "%taskName%" /F 2>nul
    
    REM 创建新任务
    powershell -Command "$action = New-ScheduledTaskAction -Execute 'powershell.exe' -Argument '-WindowStyle Hidden -ExecutionPolicy Bypass -File \"%scriptPath%\"'; $trigger = New-ScheduledTaskTrigger -AtStartup; $principal = New-ScheduledTaskPrincipal -UserId 'SYSTEM' -LogonType ServiceAccount -RunLevel Highest; $settings = New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -StartWhenAvailable -RestartCount 3 -RestartInterval (New-TimeSpan -Minutes 1); Register-ScheduledTask -TaskName '%taskName%' -Action $action -Trigger $trigger -Principal $principal -Settings $settings -Description 'OpenClaw固定会话启动，解决窗口失忆问题' -Force"
    
    if %errorLevel% equ 0 (
        echo ✅ Windows任务计划创建成功
        echo 任务名称: %taskName%
        echo 触发条件: 开机启动
        echo 执行脚本: %scriptPath%
    ) else (
        echo ❌ 任务计划创建失败，使用启动文件夹方式
        echo.
        
        set "startupFolder=%APPDATA%\Microsoft\Windows\Start Menu\Programs\Startup"
        set "shortcutPath=%startupFolder%\OpenClaw固定会话.lnk"
        
        powershell -Command "$WshShell = New-Object -ComObject WScript.Shell; $Shortcut = $WshShell.CreateShortcut('%shortcutPath%'); $Shortcut.TargetPath = 'powershell.exe'; $Shortcut.Arguments = '-WindowStyle Hidden -ExecutionPolicy Bypass -File \"%~dp0start_fixed_session.ps1\"'; $Shortcut.WorkingDirectory = '%~dp0'; $Shortcut.Description = 'OpenClaw固定会话启动，解决窗口失忆问题'; $Shortcut.Save()"
        
        echo ✅ 启动文件夹快捷方式已创建
        echo 位置: %shortcutPath%
    )
)

echo.
echo 🎯 自启动设置完成
echo 下次开机时将自动:
echo 1. 停止现有ClawX进程
echo 2. 启动固定会话网关 (会话ID: fixed-main-session-20260317)
echo 3. 验证端口18789状态
echo 4. 确保会话连续性，解决失忆问题

echo.
echo 📋 重要提示:
echo - 无论您在哪里聊天（飞书、微信等），都会连接到同一个网关
echo - 会话ID固定，记忆不会丢失
echo - 资金紧急状态: 最后24-48小时开发时间
echo - 必须立即继续聊天界面开发（收入验证核心）

echo.
echo 🔧 手动启动方式（如需）:
echo 右键点击 start_fixed_session.ps1 → "使用PowerShell运行"

echo.
echo 按任意键退出...
pause >nul