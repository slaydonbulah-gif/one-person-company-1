# AI Knowledge Base Check Script
# All AI instances must run this on startup

Write-Host "=== AI Knowledge Base Check ===" -ForegroundColor Cyan
Write-Host "Check Time: $(Get-Date)"
Write-Host "AI PID: $PID"

# Define paths
$workspace = "C:\Users\win\.openclaw\workspace"

# Files to check
$file_list = @(
    "$workspace\MEMORY.md",
    "$workspace\TOOLS.md", 
    "$workspace\USER_CUSTOM.md",
    "$workspace\memory\checklist.md",
    "$workspace\一人公司项目\项目总览.md",
    "$workspace\一人公司项目\项目进度表.md",
    "$workspace\常规操作记录\README.md"
)

# Directories to check  
$dir_list = @(
    "$workspace\memory",
    "$workspace\一人公司项目", 
    "$workspace\常规操作记录"
)

Write-Host "`nChecking files..." -ForegroundColor Yellow
$file_count = 0

foreach ($file in $file_list) {
    if (Test-Path $file) {
        Write-Host "  [OK] $($file.Split('\')[-1])" -ForegroundColor Green
        $file_count++
    } else {
        Write-Host "  [NO] $($file.Split('\')[-1])" -ForegroundColor Red
    }
}

Write-Host "`nChecking directories..." -ForegroundColor Yellow
$dir_count = 0

foreach ($dir in $dir_list) {
    if (Test-Path $dir) {
        Write-Host "  [OK] $($dir.Split('\')[-1])" -ForegroundColor Green
        $dir_count++
    } else {
        Write-Host "  [NO] $($dir.Split('\')[-1])" -ForegroundColor Red
    }
}

# Results
Write-Host "`n=== Results ===" -ForegroundColor Cyan
Write-Host "Files found: $file_count/$($file_list.Count)"
Write-Host "Dirs found: $dir_count/$($dir_list.Count)"

if ($file_count -eq $file_list.Count -and $dir_count -eq $dir_list.Count) {
    Write-Host "Status: PASS - Knowledge base complete" -ForegroundColor Green
} else {
    Write-Host "Status: FAIL - Knowledge base incomplete" -ForegroundColor Red
}

# Log to file
$log_file = "$workspace\ai_check_log.txt"
$log_entry = "$(Get-Date),$PID,$file_count,$($file_list.Count),$dir_count,$($dir_list.Count)"
$log_entry | Out-File -FilePath $log_file -Append

Write-Host "`nLog saved to: $log_file" -ForegroundColor Green
Write-Host "Check complete." -ForegroundColor Cyan