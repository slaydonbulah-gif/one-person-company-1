# OpenClaw Gateway Health Check - Simple Version
# Runs on startup to check and restart gateway if needed

# Config
$GatewayPort = 18789
$LogFile = "$env:USERPROFILE\.openclaw\gateway-health.log"

# Log function
function Write-Log {
    param([string]$Message)
    $Timestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
    $LogMessage = "[$Timestamp] $Message"
    Write-Host $LogMessage
    try {
        Add-Content -Path $LogFile -Value $LogMessage -Force
    } catch {
        # Ignore log errors
    }
}

# Check gateway status
function Test-Gateway {
    try {
        # Test TCP connection
        $Result = Test-NetConnection -ComputerName 127.0.0.1 -Port $GatewayPort -WarningAction SilentlyContinue -ErrorAction SilentlyContinue
        return $Result.TcpTestSucceeded
    } catch {
        return $false
    }
}

# Restart gateway
function Restart-Gateway {
    Write-Log "Restarting OpenClaw gateway..."
    
    # Stop gateway
    Write-Log "Stopping gateway service..."
    openclaw gateway stop 2>$null
    Start-Sleep -Seconds 2
    
    # Kill any remaining processes
    $Processes = Get-Process -Name node -ErrorAction SilentlyContinue | Where-Object {
        $_.CommandLine -like "*openclaw*gateway*"
    }
    
    if ($Processes) {
        Write-Log "Found $($Processes.Count) gateway processes, terminating..."
        $Processes | Stop-Process -Force
        Start-Sleep -Seconds 3
    }
    
    # Start gateway
    Write-Log "Starting gateway service..."
    openclaw gateway start 2>$null
    Start-Sleep -Seconds 5
    
    # Verify startup
    $MaxRetries = 10
    for ($i = 1; $i -le $MaxRetries; $i++) {
        if (Test-Gateway) {
            Write-Log "SUCCESS: Gateway started, listening on port: $GatewayPort"
            return $true
        }
        Write-Log "Waiting for gateway to start ($i/$MaxRetries)..."
        Start-Sleep -Seconds 2
    }
    
    Write-Log "FAILED: Gateway startup failed, please check manually"
    return $false
}

# Main program
Write-Log "========================================"
Write-Log "OpenClaw Gateway Health Check - Startup"
Write-Log "Start time: $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')"
Write-Log "Gateway port: $GatewayPort"
Write-Log "Log file: $LogFile"
Write-Log "========================================"

# Check gateway status
if (Test-Gateway) {
    Write-Log "SUCCESS: Gateway is running"
} else {
    Write-Log "FAILED: Gateway not responding, restarting..."
    Restart-Gateway
}

Write-Log "Health check completed"
Write-Log "========================================"

# Keep window open for a few seconds to see results
Start-Sleep -Seconds 5