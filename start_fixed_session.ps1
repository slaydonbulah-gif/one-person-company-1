# OpenClaw固定会话启动脚本 (PowerShell版)
# 解决窗口重启失忆问题 (方案B)
# 创建时间: 2026-03-17 09:47 GMT+8

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  OpenClaw固定会话启动脚本" -ForegroundColor Cyan
Write-Host "  解决窗口重启失忆问题 (方案B)" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

$SESSION_ID = "fixed-main-session-20260317"
Write-Host "使用固定会话ID: $SESSION_ID" -ForegroundColor Yellow
Write-Host ""

# 检查并停止现有网关进程
Write-Host "检查现有网关进程..." -ForegroundColor Gray
$clawProcesses = Get-Process | Where-Object {$_.ProcessName -like "*claw*"} 
if ($clawProcesses) {
    Write-Host "发现现有ClawX进程，停止中..." -ForegroundColor Yellow
    Stop-Process -Name "ClawX" -Force -ErrorAction SilentlyContinue
    Start-Sleep -Seconds 2
}

# 启动OpenClaw网关
Write-Host "启动OpenClaw网关 (固定会话)..." -ForegroundColor Green
$clawPath = "C:\Program Files\ClawX\ClawX.exe"
if (Test-Path $clawPath) {
    Start-Process -FilePath $clawPath -ArgumentList "gateway --session $SESSION_ID" -WindowStyle Hidden
} else {
    Write-Host "错误: 找不到ClawX.exe" -ForegroundColor Red
    Write-Host "路径: $clawPath" -ForegroundColor Red
    exit 1
}

Write-Host "等待网关启动 (10秒)..." -ForegroundColor Gray
Start-Sleep -Seconds 10

# 检查网关状态
Write-Host "检查网关状态..." -ForegroundColor Gray
$portCheck = netstat -ano | findstr :18789
if ($portCheck) {
    Write-Host "✅ 网关运行正常，端口18789监听中" -ForegroundColor Green
    Write-Host "访问地址: http://127.0.0.1:18789/" -ForegroundColor Green
    Write-Host "会话ID: $SESSION_ID" -ForegroundColor Green
    Write-Host ""
    Write-Host "重要: 下次重启请运行此脚本启动，确保会话固定" -ForegroundColor Cyan
    Write-Host "脚本路径: $PSScriptRoot\start_fixed_session.ps1" -ForegroundColor Cyan
} else {
    Write-Host "❌ 网关启动失败，请手动检查" -ForegroundColor Red
    Write-Host "可能的原因:" -ForegroundColor Red
    Write-Host "1. ClawX安装路径不正确" -ForegroundColor Red
    Write-Host "2. 端口18789被占用" -ForegroundColor Red
    Write-Host "3. 需要管理员权限" -ForegroundColor Red
}

Write-Host ""
Write-Host "按任意键退出..." -ForegroundColor Gray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")