@echo off
REM AI实例监控系统运行脚本
REM 定期检查AI实例合规性和知识库状态

echo ========================================
echo    AI实例监控系统
echo ========================================
echo 运行时间: %date% %time%
echo.

echo 1. 运行AI实例监控系统...
powershell -ExecutionPolicy Bypass -File "%~dp0AI实例监控系统.ps1" -GenerateReport -CheckCompliance

echo.
echo 2. 打开监控报告...
if exist "%~dp0AI实例监控报告.md" (
    echo   监控报告已生成
    echo   路径: %~dp0AI实例监控报告.md
) else (
    echo   [X] 监控报告生成失败
)

echo.
echo 3. 检查AI实例注册表...
if exist "%~dp0AI实例注册表.json" (
    for /f "tokens=*" %%i in ('powershell -Command "(Get-Content '%~dp0AI实例注册表.json' | ConvertFrom-Json).Count"') do (
        echo   注册AI实例数量: %%i
    )
) else (
    echo   [X] 注册表文件不存在
)

echo.
echo 4. 检查合规记录...
if exist "%~dp0AI实例检查记录.csv" (
    for /f "tokens=*" %%i in ('powershell -Command "(Import-Csv '%~dp0AI实例检查记录.csv').Count"') do (
        echo   总检查次数: %%i
    )
) else (
    echo   [X] 检查记录文件不存在
)

echo.
echo ========================================
echo         监控完成
echo ========================================
echo 重要提示:
echo 1. 建议每日运行一次监控系统
echo 2. 检查合规率，确保>90%
echo 3. 及时修复发现的问题
echo 4. 定期更新知识库内容
echo.
echo 按任意键退出...
pause >nul