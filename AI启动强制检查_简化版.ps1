# AI启动强制检查简化版
# 编码: UTF-8 with BOM

Write-Host "=== AI实例强制启动检查 ===" -ForegroundColor Cyan
Write-Host "检查时间: $(Get-Date)"
Write-Host "AI实例ID: $PID"

# 检查核心文件
Write-Host "`n1. 检查核心文件..." -ForegroundColor Yellow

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

# 检查目录
Write-Host "`n2. 检查目录..." -ForegroundColor Yellow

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

# 总结
Write-Host "`n=== 检查总结 ===" -ForegroundColor Cyan
Write-Host "文件检查: $foundCount/$($files.Count)"
Write-Host "目录检查: $foundDirs/$($dirs.Count)"

if ($foundCount -eq $files.Count -and $foundDirs -eq $dirs.Count) {
    Write-Host "结果: PASS" -ForegroundColor Green
    Write-Host "知识库系统完整，可以开始工作" -ForegroundColor Green
} else {
    Write-Host "结果: FAIL" -ForegroundColor Red
    Write-Host "警告: 知识库系统不完整，请修复" -ForegroundColor Yellow
}

# 记录检查
$logPath = "C:\Users\win\.openclaw\workspace\AI检查记录.txt"
$logEntry = "$(Get-Date -Format 'yyyy-MM-dd HH:mm:ss'),$PID,$foundCount,$($files.Count),$foundDirs,$($dirs.Count)"
Add-Content -Path $logPath -Value $logEntry -Encoding UTF8
Write-Host "检查记录已保存: $logPath" -ForegroundColor Green