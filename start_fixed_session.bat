@echo off
echo ========================================
echo   OpenClaw固定会话启动脚本
echo   解决窗口重启失忆问题 (方案B)
echo   创建时间: 2026-03-17 09:47 GMT+8
echo ========================================
echo.

set SESSION_ID=fixed-main-session-20260317
echo 使用固定会话ID: %SESSION_ID%
echo.

echo 停止现有网关进程...
taskkill /F /IM ClawX.exe 2>nul
timeout /t 2 /nobreak >nul

echo 启动OpenClaw网关 (固定会话)...
start "" "C:\Program Files\ClawX\ClawX.exe" gateway --session %SESSION_ID%

echo.
echo 等待网关启动 (10秒)...
timeout /t 10 /nobreak >nul

echo 检查网关状态...
netstat -ano | findstr :18789
if %ERRORLEVEL% EQU 0 (
    echo ✅ 网关运行正常，端口18789监听中
    echo 访问地址: http://127.0.0.1:18789/
    echo 会话ID: %SESSION_ID%
) else (
    echo ❌ 网关启动失败，请手动检查
)

echo.
echo 按任意键退出...
pause >nul