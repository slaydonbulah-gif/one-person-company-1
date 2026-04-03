@echo off
echo ============================================
echo   一人公司平台 - AI员工操作系统
echo   v0.5 GALAXY EDITION
echo ============================================
echo.

REM 切换到当前脚本所在目录
cd /d "%~dp0"

echo [1/3] 检查依赖项...
if exist node_modules (
    echo ✓ node_modules 目录存在
) else (
    echo ✗ node_modules 目录不存在，请先运行: pnpm install
    pause
    exit /b 1
)

echo.
echo [2/3] 启动Vite开发服务器...
start cmd /k "pnpm run dev"

echo.
echo [3/3] 启动Electron应用...
timeout /t 3 /nobreak >nul
start cmd /k "node_modules\.pnpm\electron@41.0.2\node_modules\electron\dist\electron.exe ."

echo.
echo ============================================
echo   应用启动中...
echo   浏览器访问: http://localhost:5173
echo   Electron窗口将在3秒后出现
echo ============================================
echo.
echo 按任意键关闭所有窗口...
pause >nul

REM 清理 - 查找并关闭相关进程
taskkill /F /IM electron.exe 2>nul
taskkill /F /IM node.exe 2>nul