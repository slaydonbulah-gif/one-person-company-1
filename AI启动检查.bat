@echo off
REM AI启动检查批处理文件
REM 所有来到此电脑的AI实例在启动时必须运行此脚本
REM 确保知识库系统和常规操作记录系统的正确使用

echo ========================================
echo    AI实例强制启动检查
echo ========================================
echo 检查时间: %date% %time%
echo AI实例PID: %RANDOM%
echo.

echo 1. 检查核心文件完整性...
if exist "C:\Users\win\.openclaw\workspace\MEMORY.md" (
    echo   [√] MEMORY.md 存在
) else (
    echo   [X] MEMORY.md 不存在
)

if exist "C:\Users\win\.openclaw\workspace\TOOLS.md" (
    echo   [√] TOOLS.md 存在
) else (
    echo   [X] TOOLS.md 不存在
)

if exist "C:\Users\win\.openclaw\workspace\USER_CUSTOM.md" (
    echo   [√] USER_CUSTOM.md 存在
) else (
    echo   [X] USER_CUSTOM.md 不存在
)

echo.
echo 2. 检查项目文档系统...
if exist "C:\Users\win\.openclaw\workspace\一人公司项目" (
    echo   [√] 一人公司项目 目录存在
) else (
    echo   [X] 一人公司项目 目录不存在
)

echo.
echo 3. 检查常规操作记录系统...
if exist "C:\Users\win\.openclaw\workspace\常规操作记录" (
    echo   [√] 常规操作记录 目录存在
) else (
    echo   [X] 常规操作记录 目录不存在
)

echo.
echo 4. 执行详细检查...
powershell -ExecutionPolicy Bypass -File "%~dp0AI实例强制启动检查.ps1"

echo.
echo ========================================
echo         检查完成
echo ========================================
echo 重要提示:
echo 1. 所有AI实例必须确保知识库系统完整
echo 2. 共同维护和更新知识库内容
echo 3. 遇到问题立即联系指挥官
echo.
echo 按任意键退出...
pause >nul