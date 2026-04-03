# Setup OpenClaw Gateway Auto-Start (Simple version - no admin required)
# Places shortcut in startup folder

param(
    [string]$ScriptName = "gateway-health-check-simple.ps1"
)

# Config
$WorkspacePath = "C:\Users\win\.openclaw\workspace"
$ScriptPath = Join-Path $WorkspacePath $ScriptName
$StartupFolder = "$env:USERPROFILE\AppData\Roaming\Microsoft\Windows\Start Menu\Programs\Startup"
$ShortcutName = "OpenClaw Gateway Health Check.lnk"
$ShortcutPath = Join-Path $StartupFolder $ShortcutName

# Check if script exists
if (-not (Test-Path $ScriptPath)) {
    Write-Host "ERROR: Script file not found: $ScriptPath" -ForegroundColor Red
    Write-Host "Please make sure '$ScriptName' exists in $WorkspacePath" -ForegroundColor Yellow
    exit 1
}

# Check startup folder
if (-not (Test-Path $StartupFolder)) {
    Write-Host "Creating startup folder..." -ForegroundColor Yellow
    New-Item -ItemType Directory -Path $StartupFolder -Force | Out-Null
}

# Create PowerShell shortcut
try {
    $WshShell = New-Object -ComObject WScript.Shell
    $Shortcut = $WshShell.CreateShortcut($ShortcutPath)
    
    # Set shortcut properties
    $Shortcut.TargetPath = "powershell.exe"
    $Shortcut.Arguments = "-ExecutionPolicy Bypass -WindowStyle Hidden -File `"$ScriptPath`""
    $Shortcut.WorkingDirectory = $WorkspacePath
    $Shortcut.Description = "OpenClaw Gateway Health Check - Auto-run on startup"
    $Shortcut.WindowStyle = 7  # Minimized window
    $Shortcut.Save()
    
    Write-Host "SUCCESS: Startup shortcut created!" -ForegroundColor Green
    Write-Host "Shortcut location: $ShortcutPath" -ForegroundColor Cyan
    Write-Host "Target script: $ScriptPath" -ForegroundColor Cyan
    Write-Host "" -ForegroundColor White
    Write-Host "This script will automatically run on next Windows login." -ForegroundColor Yellow
    Write-Host "" -ForegroundColor White
    
} catch {
    Write-Host "ERROR: Failed to create shortcut: $_" -ForegroundColor Red
    exit 1
}

# Verify shortcut
if (Test-Path $ShortcutPath) {
    Write-Host "SUCCESS: Shortcut verified" -ForegroundColor Green
    
    # Show startup folder contents
    Write-Host "`nStartup folder contents:" -ForegroundColor Cyan
    Get-ChildItem $StartupFolder | ForEach-Object {
        Write-Host "  - $($_.Name)" -ForegroundColor White
    }
} else {
    Write-Host "ERROR: Shortcut verification failed" -ForegroundColor Red
    exit 1
}