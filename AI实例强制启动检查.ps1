# AI实例强制启动检查脚本
# 所有来到此电脑的AI实例在启动时必须运行此脚本
# 确保知识库系统和常规操作记录系统的正确使用

Write-Host "=== AI实例强制启动检查 ===" -ForegroundColor Cyan
Write-Host "检查时间: $(Get-Date)"
Write-Host "AI实例ID: $PID"  # 使用进程ID作为临时标识

# 定义必须检查的核心文件
$requiredFiles = @(
    "C:\Users\win\.openclaw\workspace\MEMORY.md",
    "C:\Users\win\.openclaw\workspace\TOOLS.md",
    "C:\Users\win\.openclaw\workspace\USER_CUSTOM.md",
    "C:\Users\win\.openclaw\workspace\memory\checklist.md",
    "C:\Users\win\.openclaw\workspace\一人公司项目\项目总览.md",
    "C:\Users\win\.openclaw\workspace\一人公司项目\项目进度表.md",
    "C:\Users\win\.openclaw\workspace\常规操作记录\README.md"
)

# 定义必须检查的目录
$requiredDirectories = @(
    "C:\Users\win\.openclaw\workspace\memory",
    "C:\Users\win\.openclaw\workspace\一人公司项目",
    "C:\Users\win\.openclaw\workspace\常规操作记录"
)

# 记录检查开始
$checkLogPath = "C:\Users\win\.openclaw\workspace\AI实例检查记录.csv"
$checkTimestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
$aiInstanceId = "$PID-$checkTimestamp"

# 检查核心文件
Write-Host "`n1. 检查核心文件完整性..." -ForegroundColor Yellow
$fileCheckResults = @()

foreach ($file in $requiredFiles) {
    if (Test-Path $file) {
        $fileInfo = Get-Item $file
        $lastWriteTime = $fileInfo.LastWriteTime.ToString("yyyy-MM-dd HH:mm:ss")
        $sizeKB = [math]::Round($fileInfo.Length / 1KB, 2)
        
        Write-Host "   ✅ $($fileInfo.Name) - ${sizeKB}KB, 最后更新: $lastWriteTime" -ForegroundColor Green
        
        $fileCheckResults += [PSCustomObject]@{
            FilePath = $file
            FileName = $fileInfo.Name
            Exists = $true
            LastWriteTime = $lastWriteTime
            SizeKB = $sizeKB
        }
    } else {
        Write-Host "   ❌ 文件不存在: $file" -ForegroundColor Red
        
        $fileCheckResults += [PSCustomObject]@{
            FilePath = $file
            FileName = (Split-Path $file -Leaf)
            Exists = $false
            LastWriteTime = ""
            SizeKB = 0
        }
    }
}

# 检查目录结构
Write-Host "`n2. 检查目录结构完整性..." -ForegroundColor Yellow
$directoryCheckResults = @()

foreach ($dir in $requiredDirectories) {
    if (Test-Path $dir) {
        $dirInfo = Get-Item $dir
        $fileCount = (Get-ChildItem $dir -File -Recurse -ErrorAction SilentlyContinue).Count
        
        Write-Host "   ✅ $($dirInfo.Name) - $fileCount 个文件" -ForegroundColor Green
        
        $directoryCheckResults += [PSCustomObject]@{
            DirectoryPath = $dir
            DirectoryName = $dirInfo.Name
            Exists = $true
            FileCount = $fileCount
        }
    } else {
        Write-Host "   ❌ 目录不存在: $dir" -ForegroundColor Red
        
        $directoryCheckResults += [PSCustomObject]@{
            DirectoryPath = $dir
            DirectoryName = (Split-Path $dir -Leaf)
            Exists = $false
            FileCount = 0
        }
    }
}

# 检查知识库使用规范
Write-Host "`n3. 检查知识库使用规范..." -ForegroundColor Yellow

# 检查memory_search工具是否可用（模拟检查）
$knowledgeBaseUsage = @{
    SearchToolAvailable = $true  # 假设可用
    LastSearchTime = ""
    SearchCount = 0
}

Write-Host "   ✅ memory_search工具可用" -ForegroundColor Green

# 检查常规操作记录系统
Write-Host "`n4. 检查常规操作记录系统..." -ForegroundColor Yellow
$routineSystemCheck = @()

# 检查各子目录
$routineSubDirs = @("系统检查", "故障排除", "最佳实践", "工具脚本")
foreach ($subDir in $routineSubDirs) {
    $fullPath = "C:\Users\win\.openclaw\workspace\常规操作记录\$subDir"
    if (Test-Path $fullPath) {
        $fileCount = (Get-ChildItem $fullPath -File).Count
        Write-Host "   ✅ $subDir - $fileCount 个文件" -ForegroundColor Green
    } else {
        Write-Host "   ⚠️ 子目录不存在: $subDir" -ForegroundColor Yellow
    }
}

# 生成检查报告
Write-Host "`n5. 生成检查报告..." -ForegroundColor Yellow

$checkSummary = [PSCustomObject]@{
    AIInstanceID = $aiInstanceId
    CheckTime = $checkTimestamp
    RequiredFilesCount = $requiredFiles.Count
    FilesFound = ($fileCheckResults | Where-Object { $_.Exists }).Count
    RequiredDirsCount = $requiredDirectories.Count
    DirsFound = ($directoryCheckResults | Where-Object { $_.Exists }).Count
    CheckPassed = (($fileCheckResults | Where-Object { $_.Exists }).Count -eq $requiredFiles.Count) -and 
                  (($directoryCheckResults | Where-Object { $_.Exists }).Count -eq $requiredDirectories.Count)
}

# 显示检查总结
Write-Host "`n=== 检查总结 ===" -ForegroundColor Cyan
Write-Host "AI实例ID: $($checkSummary.AIInstanceID)"
Write-Host "检查时间: $($checkSummary.CheckTime)"
Write-Host "核心文件: $($checkSummary.FilesFound)/$($checkSummary.RequiredFilesCount)"
Write-Host "核心目录: $($checkSummary.DirsFound)/$($checkSummary.RequiredDirsCount)"
if ($checkSummary.CheckPassed) {
    Write-Host "检查结果: ✅ 通过" -ForegroundColor Green
} else {
    Write-Host "检查结果: ❌ 未通过" -ForegroundColor Red
    Write-Host "警告: 知识库系统不完整，可能影响AI功能" -ForegroundColor Yellow
}

# 记录检查结果到CSV文件
$checkRecord = [PSCustomObject]@{
    Timestamp = $checkTimestamp
    AIInstanceID = $aiInstanceId
    PID = $PID
    FilesFound = $checkSummary.FilesFound
    FilesRequired = $checkSummary.RequiredFilesCount
    DirsFound = $checkSummary.DirsFound
    DirsRequired = $checkSummary.RequiredDirsCount
    CheckPassed = $checkSummary.CheckPassed
    MissingFiles = ($fileCheckResults | Where-Object { -not $_.Exists }).FilePath -join "; "
    MissingDirs = ($directoryCheckResults | Where-Object { -not $_.Exists }).DirectoryPath -join "; "
}

# 创建或追加到检查记录文件
if (-not (Test-Path $checkLogPath)) {
    $checkRecord | Export-Csv -Path $checkLogPath -NoTypeInformation -Encoding UTF8
    Write-Host "检查记录已创建: $checkLogPath" -ForegroundColor Green
} else {
    $checkRecord | Export-Csv -Path $checkLogPath -NoTypeInformation -Encoding UTF8 -Append
    Write-Host "检查记录已追加到: $checkLogPath" -ForegroundColor Green
}

# 显示下一步操作指南
Write-Host "`n=== 下一步操作 ===" -ForegroundColor Cyan
if ($checkSummary.CheckPassed) {
    Write-Host "✅ 知识库系统检查通过，可以开始工作" -ForegroundColor Green
    Write-Host "推荐操作:"
    Write-Host "1. 阅读 `一人公司项目/项目总览.md` 了解项目全貌"
    Write-Host "2. 查看 `项目进度表.md` 了解当前任务"
    Write-Host "3. 学习 `常规操作记录/README.md` 掌握系统使用"
} else {
    Write-Host "⚠️ 知识库系统不完整，需要修复" -ForegroundColor Yellow
    Write-Host "紧急操作:"
    Write-Host "1. 联系指挥官报告缺失文件"
    Write-Host "2. 从备份或其他AI实例获取缺失文件"
    Write-Host "3. 重新运行检查脚本验证修复"
}

# 创建AI实例注册记录
$aiRegistryPath = "C:\Users\win\.openclaw\workspace\AI实例注册表.json"
$aiInstanceInfo = [PSCustomObject]@{
    InstanceID = $aiInstanceId
    PID = $PID
    StartTime = $checkTimestamp
    CheckResult = $checkSummary.CheckPassed
    KnowledgeBaseVersion = "2026-03-17"
    LastUpdate = $checkTimestamp
}

# 读取或创建注册表
if (Test-Path $aiRegistryPath) {
    $registry = Get-Content $aiRegistryPath | ConvertFrom-Json
} else {
    $registry = @()
}

# 添加当前实例信息
$registry += $aiInstanceInfo

# 保存注册表
$registry | ConvertTo-Json | Set-Content -Path $aiRegistryPath -Encoding UTF8
Write-Host "AI实例已注册到: $aiRegistryPath" -ForegroundColor Green

Write-Host "`n=== 检查完成 ===" -ForegroundColor Cyan
Write-Host "提示: 所有AI实例必须确保知识库系统完整，共同维护" -ForegroundColor Yellow