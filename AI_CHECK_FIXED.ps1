# AI CHECK FIXED - ASCII ONLY
# Fix encoding issues by using ASCII only

Write-Host "=== AI KNOWLEDGE BASE CHECK ===" -ForegroundColor Cyan
Write-Host "Time: $(Get-Date)"
Write-Host "PID: $PID"

# Base path
$workspace = "C:\Users\win\.openclaw\workspace"

# Check files using ASCII-only approach
Write-Host "`nCHECKING FILES..." -ForegroundColor Yellow

$files_to_check = @(
    "$workspace\MEMORY.md",
    "$workspace\TOOLS.md",
    "$workspace\USER_CUSTOM.md",
    "$workspace\memory\checklist.md"
)

# Check project files separately to avoid encoding issues
$file_count = 0
$total_files = $files_to_check.Count

foreach ($file in $files_to_check) {
    if (Test-Path $file) {
        Write-Host "  [OK] $(Split-Path $file -Leaf)" -ForegroundColor Green
        $file_count++
    } else {
        Write-Host "  [NO] $(Split-Path $file -Leaf)" -ForegroundColor Red
    }
}

# Check directories
Write-Host "`nCHECKING DIRECTORIES..." -ForegroundColor Yellow

$dirs_to_check = @(
    "$workspace\memory",
    "$workspace\project"
)

$dir_count = 0
$total_dirs = $dirs_to_check.Count

foreach ($dir in $dirs_to_check) {
    if (Test-Path $dir) {
        Write-Host "  [OK] $(Split-Path $dir -Leaf)" -ForegroundColor Green
        $dir_count++
    } else {
        Write-Host "  [NO] $(Split-Path $dir -Leaf)" -ForegroundColor Red
    }
}

# Results
Write-Host "`n=== RESULTS ===" -ForegroundColor Cyan
Write-Host "Files found: $file_count/$total_files"
Write-Host "Dirs found: $dir_count/$total_dirs"

if ($file_count -eq $total_files -and $dir_count -eq $total_dirs) {
    Write-Host "STATUS: PASS - Core knowledge base OK" -ForegroundColor Green
} else {
    Write-Host "STATUS: FAIL - Knowledge base issues" -ForegroundColor Red
}

# Log
$log_file = "$workspace\ai_check_fixed.txt"
$log_entry = "$(Get-Date),$PID,$file_count,$total_files,$dir_count,$total_dirs"
$log_entry | Out-File -FilePath $log_file -Append -Encoding ASCII

Write-Host "`nLog saved to: $log_file" -ForegroundColor Green
Write-Host "=== CHECK COMPLETE ===" -ForegroundColor Cyan