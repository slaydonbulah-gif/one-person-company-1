# Memory Manager PowerShell Script for Windows
# This script runs the memory-manager bash scripts via Git bash

$bashPath = "C:\Program Files\Git\bin\bash.exe"
$skillPath = "$env:USERPROFILE\.openclaw\skills\memory-manager-1.0.0"
$workspacePath = "$env:USERPROFILE\.openclaw\workspace"
$logPath = "$workspacePath\memory\memory-manager.log"

# Function to log messages
function Write-Log {
    param([string]$Message, [string]$Level = "INFO")
    $timestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
    $logMessage = "[$timestamp] [$Level] $Message"
    Add-Content -Path $logPath -Value $logMessage
    Write-Host $logMessage
}

# Check if Git bash exists
if (-not (Test-Path $bashPath)) {
    Write-Host "ERROR: Git bash not found at $bashPath" -ForegroundColor Red
    Write-Host "Please install Git for Windows from: https://git-scm.com/download/win" -ForegroundColor Yellow
    exit 1
}

# Check if skill directory exists
if (-not (Test-Path $skillPath)) {
    Write-Log "ERROR: memory-manager skill not found at $skillPath" "ERROR"
    exit 1
}

# Check if workspace directory exists
if (-not (Test-Path $workspacePath)) {
    Write-Log "ERROR: OpenClaw workspace not found at $workspacePath" "ERROR"
    exit 1
}

# Create log directory if needed
$logDir = Split-Path $logPath -Parent
if (-not (Test-Path $logDir)) {
    New-Item -ItemType Directory -Path $logDir -Force | Out-Null
}

Write-Log "Starting memory manager execution..."

# Function to run bash script
function Invoke-BashScript {
    param([string]$ScriptName, [string]$Description)
    
    $scriptPath = Join-Path $skillPath $ScriptName
    if (-not (Test-Path $scriptPath)) {
        Write-Log "ERROR: Script not found: $ScriptName" "ERROR"
        return $false
    }
    
    Write-Log "Running: $Description ($ScriptName)"
    
    try {
        $output = & $bashPath $scriptPath 2>&1
        $exitCode = $LASTEXITCODE
        
        if ($exitCode -eq 0) {
            Write-Log "Completed: $Description" "SUCCESS"
            if ($output) {
                Write-Log "Output: $output"
            }
            return $true
        } else {
            Write-Log "Failed: $Description (Exit code: $exitCode)" "ERROR"
            if ($output) {
                Write-Log "Error output: $output" "ERROR"
            }
            return $false
        }
    }
    catch {
        Write-Log "Exception running $ScriptName: $($_)" "ERROR"
        return $false
    }
}

# Get current hour for scheduling
$currentHour = (Get-Date).Hour
$currentDayOfWeek = (Get-Date).DayOfWeek

Write-Log "Current time: $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')"
Write-Log "Hour: $currentHour, Day: $currentDayOfWeek"

# Always run detection (every 2 hours)
Write-Log "=== Running Compression Detection ==="
$detectResult = Invoke-BashScript "detect.sh" "Compression detection"

if (-not $detectResult) {
    Write-Log "Detection failed, stopping further execution" "WARNING"
    exit 1
}

# Run snapshot if needed (based on detection output or schedule)
# Note: The detect.sh script should indicate if snapshot is needed
# For now, we'll run snapshot if detection was successful
Write-Log "=== Running Snapshot (if needed) ==="
$snapshotResult = Invoke-BashScript "snapshot.sh" "Memory snapshot"

# Run organize daily at 23:00 (11 PM)
if ($currentHour -eq 23) {
    Write-Log "=== Running Daily Organization ==="
    $organizeResult = Invoke-BashScript "organize.sh" "Memory organization"
    
    # Also run stats to see the result
    Write-Log "=== Running Statistics ==="
    $statsResult = Invoke-BashScript "stats.sh" "Memory statistics"
}

Write-Log "Memory manager execution completed"
Write-Log "====================================="