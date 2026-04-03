# Script to create Windows Scheduled Task for Memory Manager
# NOTE: Must be run as Administrator

param(
    [switch]$Force = $false
)

# Check if running as Administrator
$currentUser = [Security.Principal.WindowsIdentity]::GetCurrent()
$principal = New-Object Security.Principal.WindowsPrincipal($currentUser)
$isAdmin = $principal.IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)

if (-not $isAdmin) {
    Write-Host "ERROR: This script must be run as Administrator!" -ForegroundColor Red
    Write-Host "Please right-click PowerShell and select 'Run as Administrator'" -ForegroundColor Yellow
    exit 1
}

# Paths
$scriptPath = "$env:USERPROFILE\.openclaw\workspace\memory-manager.ps1"
$taskName = "OpenClaw Memory Manager"
$taskDescription = "Automatically manages OpenClaw memory files: compression detection, snapshots, and organization"

# Check if PowerShell script exists
if (-not (Test-Path $scriptPath)) {
    Write-Host "ERROR: Memory manager script not found at:" -ForegroundColor Red
    Write-Host "  $scriptPath" -ForegroundColor Yellow
    Write-Host "Please make sure memory-manager.ps1 exists in the workspace." -ForegroundColor Yellow
    exit 1
}

# Check if task already exists
$existingTask = Get-ScheduledTask -TaskName $taskName -ErrorAction SilentlyContinue

if ($existingTask -and -not $Force) {
    Write-Host "WARNING: Scheduled task '$taskName' already exists!" -ForegroundColor Yellow
    Write-Host "Use -Force parameter to delete and recreate it." -ForegroundColor Yellow
    exit 1
}

# Delete existing task if forced
if ($existingTask -and $Force) {
    Write-Host "Removing existing task: $taskName" -ForegroundColor Yellow
    Unregister-ScheduledTask -TaskName $taskName -Confirm:$false
}

# Create the scheduled task action
$action = New-ScheduledTaskAction `
    -Execute "powershell.exe" `
    -Argument "-NoProfile -ExecutionPolicy Bypass -File `"$scriptPath`""

# Create triggers
# Trigger 1: Every 2 hours, starting now
$trigger1 = New-ScheduledTaskTrigger `
    -Once `
    -At (Get-Date) `
    -RepetitionInterval (New-TimeSpan -Hours 2) `
    -RepetitionDuration (New-TimeSpan -Days 3650) # 10 years

# Trigger 2: Daily at 23:00 (11 PM)
$trigger2 = New-ScheduledTaskTrigger `
    -Daily `
    -At "23:00"

# Settings
$settings = New-ScheduledTaskSettingsSet `
    -AllowStartIfOnBatteries `
    -DontStopIfGoingOnBatteries `
    -StartWhenAvailable `
    -WakeToRun:$false `
    -MultipleInstances IgnoreNew `
    -RestartCount 3 `
    -RestartInterval (New-TimeSpan -Minutes 1)

# Principal (run as current user)
$principal = New-ScheduledTaskPrincipal `
    -UserId "$env:USERDOMAIN\$env:USERNAME" `
    -LogonType Interactive `
    -RunLevel Limited

# Register the task
Write-Host "Creating scheduled task: $taskName" -ForegroundColor Green
Write-Host "  Description: $taskDescription" -ForegroundColor Cyan
Write-Host "  Script: $scriptPath" -ForegroundColor Cyan
Write-Host "  Triggers:" -ForegroundColor Cyan
Write-Host "    - Every 2 hours" -ForegroundColor Cyan
Write-Host "    - Daily at 23:00" -ForegroundColor Cyan

try {
    $task = Register-ScheduledTask `
        -TaskName $taskName `
        -Description $taskDescription `
        -Action $action `
        -Trigger $trigger1, $trigger2 `
        -Settings $settings `
        -Principal $principal
    
    Write-Host "SUCCESS: Scheduled task created!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Task Details:" -ForegroundColor Cyan
    Write-Host "  Name: $($task.TaskName)" -ForegroundColor White
    Write-Host "  State: $($task.State)" -ForegroundColor White
    Write-Host "  Next Run Time: $($task.NextRunTime)" -ForegroundColor White
    
    # Test run the task immediately
    Write-Host ""
    Write-Host "Testing task execution..." -ForegroundColor Yellow
    Start-ScheduledTask -TaskName $taskName
    Start-Sleep -Seconds 3
    
    $taskState = (Get-ScheduledTask -TaskName $taskName).State
    Write-Host "Task State after test run: $taskState" -ForegroundColor White
    
    # Check log file
    $logPath = "$env:USERPROFILE\.openclaw\workspace\memory\memory-manager.log"
    if (Test-Path $logPath) {
        Write-Host ""
        Write-Host "Log file created at: $logPath" -ForegroundColor Green
        Write-Host "Last 5 lines of log:" -ForegroundColor Cyan
        Get-Content $logPath -Tail 5 | ForEach-Object { Write-Host "  $_" }
    }
}
catch {
    Write-Host "ERROR creating scheduled task: $_" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "=== Installation Complete ===" -ForegroundColor Green
Write-Host "1. The task will run every 2 hours for compression detection" -ForegroundColor White
Write-Host "2. It will run daily at 23:00 for memory organization" -ForegroundColor White
Write-Host "3. Logs are saved to: $env:USERPROFILE\.openclaw\workspace\memory\memory-manager.log" -ForegroundColor White
Write-Host ""
Write-Host "To manually run the task:" -ForegroundColor Cyan
Write-Host "  PowerShell: Start-ScheduledTask -TaskName '$taskName'" -ForegroundColor White
Write-Host "  Task Scheduler GUI: Open 'taskschd.msc' and find '$taskName'" -ForegroundColor White
Write-Host ""
Write-Host "To modify or delete the task:" -ForegroundColor Cyan
Write-Host "  PowerShell: Unregister-ScheduledTask -TaskName '$taskName' -Confirm:`$false" -ForegroundColor White