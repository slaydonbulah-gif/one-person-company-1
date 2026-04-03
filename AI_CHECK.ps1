# AI CHECK SCRIPT - ASCII ENCODING

Write-Host "=== AI INSTANCE CHECK ===" -ForegroundColor Cyan
Write-Host "Time: $(Get-Date)"
Write-Host "PID: $PID"

# Files to check
$files = @(
    "MEMORY.md",
    "TOOLS.md", 
    "USER_CUSTOM.md",
    "memory/checklist.md",
    "一人公司项目/项目总览.md",
    "一人公司项目/项目进度表.md",
    "常规操作记录/README.md"
)

$base = "C:\Users\win\.openclaw\workspace"
$found = 0

Write-Host "`nCHECKING FILES..." -ForegroundColor Yellow

foreach ($f in $files) {
    $path = Join-Path $base $f
    if (Test-Path $path) {
        Write-Host "  OK: $f" -ForegroundColor Green
        $found++
    } else {
        Write-Host "  MISSING: $f" -ForegroundColor Red
    }
}

# Directories to check
$dirs = @(
    "memory",
    "一人公司项目", 
    "常规操作记录"
)

$foundDirs = 0

Write-Host "`nCHECKING DIRECTORIES..." -ForegroundColor Yellow

foreach ($d in $dirs) {
    $path = Join-Path $base $d
    if (Test-Path $path) {
        Write-Host "  OK: $d" -ForegroundColor Green
        $foundDirs++
    } else {
        Write-Host "  MISSING: $d" -ForegroundColor Red
    }
}

# Summary
Write-Host "`n=== SUMMARY ===" -ForegroundColor Cyan
Write-Host "Files: $found/$($files.Count)"
Write-Host "Dirs: $foundDirs/$($dirs.Count)"

if ($found -eq $files.Count -and $foundDirs -eq $dirs.Count) {
    Write-Host "RESULT: PASS" -ForegroundColor Green
    Write-Host "Knowledge base OK" -ForegroundColor Green
} else {
    Write-Host "RESULT: FAIL" -ForegroundColor Red
    Write-Host "Knowledge base incomplete" -ForegroundColor Yellow
}

# Log
$log = "C:\Users\win\.openclaw\workspace\AI_CHECK_LOG.txt"
$entry = "$(Get-Date),$PID,$found,$($files.Count),$foundDirs,$($dirs.Count)"
$entry | Out-File -FilePath $log -Append -Encoding ASCII

Write-Host "`nCheck logged to: $log" -ForegroundColor Green
Write-Host "=== DONE ===" -ForegroundColor Cyan