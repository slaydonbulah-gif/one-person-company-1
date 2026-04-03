# 创建OpenClaw网关开机启动（简单版 - 无需管理员权限）
# 将快捷方式放入启动文件夹

param(
    [string]$ScriptName = "gateway-health-check.ps1"
)

# 配置
$WorkspacePath = "C:\Users\win\.openclaw\workspace"
$ScriptPath = Join-Path $WorkspacePath $ScriptName
$StartupFolder = "$env:USERPROFILE\AppData\Roaming\Microsoft\Windows\Start Menu\Programs\Startup"
$ShortcutName = "OpenClaw Gateway Health Check.lnk"
$ShortcutPath = Join-Path $StartupFolder $ShortcutName

# 检查脚本是否存在
if (-not (Test-Path $ScriptPath)) {
    Write-Host "❌ 脚本文件不存在: $ScriptPath" -ForegroundColor Red
    Write-Host "请确保脚本 '$ScriptName' 存在于 $WorkspacePath" -ForegroundColor Yellow
    exit 1
}

# 检查启动文件夹是否存在
if (-not (Test-Path $StartupFolder)) {
    Write-Host "创建启动文件夹..." -ForegroundColor Yellow
    New-Item -ItemType Directory -Path $StartupFolder -Force | Out-Null
}

# 创建PowerShell快捷方式
$WshShell = New-Object -ComObject WScript.Shell
$Shortcut = $WshShell.CreateShortcut($ShortcutPath)

# 设置快捷方式属性
$Shortcut.TargetPath = "powershell.exe"
$Shortcut.Arguments = "-ExecutionPolicy Bypass -WindowStyle Hidden -File `"$ScriptPath`""
$Shortcut.WorkingDirectory = $WorkspacePath
$Shortcut.Description = "OpenClaw网关健康检查 - 开机自动运行"
$Shortcut.WindowStyle = 7  # 最小化窗口
$Shortcut.Save()

Write-Host "✅ 开机启动快捷方式创建成功!" -ForegroundColor Green
Write-Host "快捷方式位置: $ShortcutPath" -ForegroundColor Cyan
Write-Host "目标脚本: $ScriptPath" -ForegroundColor Cyan
Write-Host "" -ForegroundColor White
Write-Host "下次登录Windows时，此脚本将自动运行检查网关状态。" -ForegroundColor Yellow
Write-Host "" -ForegroundColor White

# 验证快捷方式
if (Test-Path $ShortcutPath) {
    Write-Host "✅ 验证成功: 快捷方式已创建" -ForegroundColor Green
    
    # 显示启动文件夹内容
    Write-Host "`n启动文件夹内容:" -ForegroundColor Cyan
    Get-ChildItem $StartupFolder | ForEach-Object {
        Write-Host "  - $($_.Name)" -ForegroundColor White
    }
} else {
    Write-Host "❌ 验证失败: 快捷方式未创建" -ForegroundColor Red
}