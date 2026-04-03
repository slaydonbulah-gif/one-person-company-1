@echo off
echo Creating OpenClaw Gateway Auto-Restart Scheduled Task
echo =====================================================

REM Check for admin privileges
net session >nul 2>&1
if %errorLevel% neq 0 (
    echo ERROR: This script requires administrator privileges.
    echo Please run as administrator.
    pause
    exit /b 1
)

REM Define variables
set TASK_NAME=OpenClawGatewayAutoRestart
set SCRIPT_PATH=C:\Users\win\.openclaw\workspace\gateway-auto-restart.ps1
set USERNAME=%USERNAME%

REM Delete existing task if exists
echo Checking for existing task...
schtasks /query /tn %TASK_NAME% >nul 2>&1
if %errorLevel% equ 0 (
    echo Deleting existing task...
    schtasks /delete /tn %TASK_NAME% /f
    echo Task deleted.
)

REM Create new task
echo.
echo Creating new scheduled task...
echo Task Name: %TASK_NAME%
echo Script: %SCRIPT_PATH%
echo Trigger: Every 10 minutes
echo.

REM Correct schtasks syntax
schtasks /create /tn %TASK_NAME% /sc minute /mo 10 /ru "%USERNAME%" /tr "powershell -ExecutionPolicy Bypass -WindowStyle Hidden -File \"%SCRIPT_PATH%\"" /f

if %errorLevel% neq 0 (
    echo ERROR: Failed to create scheduled task.
    echo.
    echo Trying alternative method...
    
    REM Alternative method with separate parameters
    schtasks /create /tn %TASK_NAME% /sc minute /mo 10 /ru "%USERNAME%" /tr "powershell -ExecutionPolicy Bypass -WindowStyle Hidden -File \"%SCRIPT_PATH%\"" /f
    
    if %errorLevel% neq 0 (
        echo ERROR: Both methods failed. Please check schtasks syntax.
        pause
        exit /b 1
    )
)

REM Verify task creation
echo.
echo Verifying task creation...
schtasks /query /tn %TASK_NAME%

if %errorLevel% equ 0 (
    echo.
    echo SUCCESS: Scheduled task created successfully!
    echo - Task will run every 10 minutes
    echo - Monitors OpenClaw gateway port 18789
    echo - Auto-restarts if gateway fails
    echo.
    echo To run immediately: schtasks /run /tn %TASK_NAME%
    echo To delete: schtasks /delete /tn %TASK_NAME% /f
) else (
    echo ERROR: Task verification failed.
)

echo.
echo Task details:
schtasks /query /tn %TASK_NAME% /fo list

pause