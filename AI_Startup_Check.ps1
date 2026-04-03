# AI Startup Check Script
# All AI instances must run this script on startup

Write-Host "=== AI Instance Startup Check ===" -ForegroundColor Cyan
Write-Host "Check Time: $(Get-Date)"
Write-Host "AI Instance PID: $PID"

# Check core files
Write-Host "`n1. Checking Core Files..." -ForegroundColor Yellow

$files = @(
    "MEMORY.md",
    "TOOLS.md", 
    "USER_CUSTOM.md",
    "memory/checklist.md",
    "一人公司项目/项目总览.md",
    "一人公司项目/项目进度表.md",
    "常规操作记录/README.md"
)

$basePath = "C:\Users\win\.openclaw\workspace"
$foundCount = 0

foreach ($file in $files) {
    $fullPath = Join-Path $basePath $file
    if (Test-Path $fullPath) {
        Write-Host "   [OK] $file" -ForegroundColor Green
        $foundCount++
    } else {
        Write-Host "   [NO] $file" -ForegroundColor Red
    }
}

# Check directories
Write-Host "`n2. Checking Directories..." -ForegroundColor Yellow

$dirs = @(
    "memory",
    "一人公司项目", 
    "常规操作记录"
)

$foundDirs = 0
foreach ($dir in $dirs) {
    $fullPath = Join-Path $basePath $dir
    if (Test-Path $fullPath) {
        Write-Host "   [OK] $dir" -ForegroundColor Green
        $foundDirs++
    } else {
        Write-Host "   [NO] $dir" -ForegroundColor Red
    }
}

# Summary
Write-Host "`n=== Check Summary ===" -ForegroundColor Cyan
Write-Host "Files Checked: $foundCount/$($files.Count)"
Write-Host "Dirs Checked: $foundDirs/$($dirs.Count)"

if ($foundCount -eq $files.Count -and $foundDirs -eq $dirs.Count) {
    Write-Host "Result: PASS" -ForegroundColor Green
    Write-Host "Knowledge Base System is complete, ready to work" -ForegroundColor Green
} else {
    Write-Host "Result: FAIL" -ForegroundColor Red
    Write-Host "Warning: Knowledge Base System is incomplete, please fix" -ForegroundColor Yellow
}

# Log the check
$logPath = "C:\Users\win\.openclaw\workspace\AI_Check_Log.txt"
$logEntry = "$(Get-Date -Format 'yyyy-MM-dd HH:mm:ss'),$PID,$foundCount,$($files.Count),$foundDirs,$($dirs.Count)"
Add-Content -Path $logPath -Value $logEntry -Encoding UTF8
Write-Host "Check logged to: $logPath" -ForegroundColor Green

Write-Host "`n=== Check Complete ===" -ForegroundColor Cyan
Write-Host "All AI instances must ensure Knowledge Base System integrity" -ForegroundColor Yellow