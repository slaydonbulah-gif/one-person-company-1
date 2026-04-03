# AI实例监控系统
# 监控所有AI实例的知识库使用情况和更新状态

param(
    [switch]$GenerateReport,
    [switch]$CheckCompliance,
    [switch]$NotifyIssues
)

Write-Host "=== AI实例监控系统 ===" -ForegroundColor Cyan
Write-Host "启动时间: $(Get-Date)"
Write-Host "模式: $(if ($GenerateReport) { '生成报告' } elseif ($CheckCompliance) { '检查合规性' } elseif ($NotifyIssues) { '通知问题' } else { '标准监控' })"

# 配置文件路径
$checkLogPath = "C:\Users\win\.openclaw\workspace\AI实例检查记录.csv"
$registryPath = "C:\Users\win\.openclaw\workspace\AI实例注册表.json"
$monitorReportPath = "C:\Users\win\.openclaw\workspace\AI实例监控报告.md"

# 检查监控文件是否存在
if (-not (Test-Path $checkLogPath)) {
    Write-Host "警告: 检查记录文件不存在: $checkLogPath" -ForegroundColor Yellow
    Write-Host "创建空检查记录文件..." -ForegroundColor Yellow
    "Timestamp,AIInstanceID,PID,FilesFound,FilesRequired,DirsFound,DirsRequired,CheckPassed,MissingFiles,MissingDirs" | 
        Out-File -FilePath $checkLogPath -Encoding UTF8
}

if (-not (Test-Path $registryPath)) {
    Write-Host "警告: 注册表文件不存在: $registryPath" -ForegroundColor Yellow
    Write-Host "创建空注册表文件..." -ForegroundColor Yellow
    "[]" | Out-File -FilePath $registryPath -Encoding UTF8
}

# 读取检查记录
Write-Host "`n1. 读取检查记录..." -ForegroundColor Yellow
if (Test-Path $checkLogPath) {
    $checkRecords = Import-Csv -Path $checkLogPath -Encoding UTF8
    $totalChecks = $checkRecords.Count
    $passedChecks = ($checkRecords | Where-Object { $_.CheckPassed -eq "True" }).Count
    $complianceRate = if ($totalChecks -gt 0) { [math]::Round(($passedChecks / $totalChecks * 100), 2) } else { 0 }
    
    Write-Host "   总检查次数: $totalChecks" -ForegroundColor White
    Write-Host "   通过次数: $passedChecks" -ForegroundColor Green
    Write-Host "   合规率: ${complianceRate}%" -ForegroundColor $(if ($complianceRate -ge 90) { "Green" } elseif ($complianceRate -ge 70) { "Yellow" } else { "Red" })
    
    # 显示最近5次检查
    if ($totalChecks -gt 0) {
        Write-Host "   最近检查记录:" -ForegroundColor White
        $recentChecks = $checkRecords | Select-Object -Last 5 | Sort-Object Timestamp -Descending
        foreach ($check in $recentChecks) {
            $status = if ($check.CheckPassed -eq "True") { "✅" } else { "❌" }
            Write-Host "     $status $($check.Timestamp) - $($check.AIInstanceID) - 文件: $($check.FilesFound)/$($check.FilesRequired)" -ForegroundColor $(if ($check.CheckPassed -eq "True") { "Green" } else { "Red" })
        }
    }
} else {
    Write-Host "   错误: 检查记录文件不存在" -ForegroundColor Red
    $checkRecords = @()
}

# 读取注册表
Write-Host "`n2. 读取AI实例注册表..." -ForegroundColor Yellow
if (Test-Path $registryPath) {
    $registry = Get-Content $registryPath -Raw | ConvertFrom-Json
    $totalRegistered = $registry.Count
    $activeInstances = $registry | Where-Object { 
        # 简单的活跃判断：最近24小时内启动的实例
        $startTime = [datetime]::ParseExact($_.StartTime, "yyyy-MM-dd HH:mm:ss", $null)
        (New-TimeSpan -Start $startTime -End (Get-Date)).TotalHours -le 24
    }
    
    Write-Host "   总注册实例: $totalRegistered" -ForegroundColor White
    Write-Host "   活跃实例(24小时内): $($activeInstances.Count)" -ForegroundColor Green
    
    # 显示活跃实例
    if ($activeInstances.Count -gt 0) {
        Write-Host "   活跃实例列表:" -ForegroundColor White
        foreach ($instance in $activeInstances | Select-Object -First 10) {
            $status = if ($instance.CheckResult -eq $true) { "✅" } else { "❌" }
            Write-Host "     $status $($instance.InstanceID) - PID: $($instance.PID) - $($instance.StartTime)" -ForegroundColor $(if ($instance.CheckResult -eq $true) { "Green" } else { "Red" })
        }
        if ($activeInstances.Count -gt 10) {
            Write-Host "     ... 还有 $($activeInstances.Count - 10) 个活跃实例" -ForegroundColor Gray
        }
    }
} else {
    Write-Host "   错误: 注册表文件不存在" -ForegroundColor Red
    $registry = @()
}

# 检查知识库文件更新状态
Write-Host "`n3. 检查知识库文件更新状态..." -ForegroundColor Yellow
$knowledgeBaseFiles = @(
    @{Path="C:\Users\win\.openclaw\workspace\MEMORY.md"; Name="MEMORY.md"; MaxAgeHours=24},
    @{Path="C:\Users\win\.openclaw\workspace\TOOLS.md"; Name="TOOLS.md"; MaxAgeHours=24},
    @{Path="C:\Users\win\.openclaw\workspace\USER_CUSTOM.md"; Name="USER_CUSTOM.md"; MaxAgeHours=24},
    @{Path="C:\Users\win\.openclaw\workspace\一人公司项目\项目总览.md"; Name="项目总览.md"; MaxAgeHours=48},
    @{Path="C:\Users\win\.openclaw\workspace\一人公司项目\项目进度表.md"; Name="项目进度表.md"; MaxAgeHours=12},
    @{Path="C:\Users\win\.openclaw\workspace\常规操作记录\README.md"; Name="常规操作记录README.md"; MaxAgeHours=48}
)

$fileStatus = @()
foreach ($fileInfo in $knowledgeBaseFiles) {
    if (Test-Path $fileInfo.Path) {
        $file = Get-Item $fileInfo.Path
        $ageHours = [math]::Round((New-TimeSpan -Start $file.LastWriteTime -End (Get-Date)).TotalHours, 1)
        $status = if ($ageHours -le $fileInfo.MaxAgeHours) { "✅" } else { "⚠️" }
        $color = if ($ageHours -le $fileInfo.MaxAgeHours) { "Green" } else { "Yellow" }
        
        Write-Host "   $status $($fileInfo.Name) - ${ageHours}小时前更新" -ForegroundColor $color
        
        $fileStatus += [PSCustomObject]@{
            FileName = $fileInfo.Name
            Path = $fileInfo.Path
            LastWriteTime = $file.LastWriteTime.ToString("yyyy-MM-dd HH:mm:ss")
            AgeHours = $ageHours
            MaxAgeHours = $fileInfo.MaxAgeHours
            Status = if ($ageHours -le $fileInfo.MaxAgeHours) { "正常" } else { "需更新" }
        }
    } else {
        Write-Host "   ❌ $($fileInfo.Name) - 文件不存在" -ForegroundColor Red
        
        $fileStatus += [PSCustomObject]@{
            FileName = $fileInfo.Name
            Path = $fileInfo.Path
            LastWriteTime = ""
            AgeHours = 999
            MaxAgeHours = $fileInfo.MaxAgeHours
            Status = "缺失"
        }
    }
}

# 检查常规操作记录系统完整性
Write-Host "`n4. 检查常规操作记录系统..." -ForegroundColor Yellow
$routineSystemPaths = @(
    "C:\Users\win\.openclaw\workspace\常规操作记录\系统检查",
    "C:\Users\win\.openclaw\workspace\常规操作记录\故障排除", 
    "C:\Users\win\.openclaw\workspace\常规操作记录\最佳实践",
    "C:\Users\win\.openclaw\workspace\常规操作记录\工具脚本"
)

$routineStatus = @()
foreach ($path in $routineSystemPaths) {
    if (Test-Path $path) {
        $fileCount = (Get-ChildItem $path -File).Count
        $status = if ($fileCount -gt 0) { "✅" } else { "⚠️" }
        $color = if ($fileCount -gt 0) { "Green" } else { "Yellow" }
        
        Write-Host "   $status $(Split-Path $path -Leaf) - $fileCount 个文件" -ForegroundColor $color
        
        $routineStatus += [PSCustomObject]@{
            Category = Split-Path $path -Leaf
            Path = $path
            FileCount = $fileCount
            Status = if ($fileCount -gt 0) { "正常" } else { "需补充" }
        }
    } else {
        Write-Host "   ❌ $(Split-Path $path -Leaf) - 目录不存在" -ForegroundColor Red
        
        $routineStatus += [PSCustomObject]@{
            Category = Split-Path $path -Leaf
            Path = $path
            FileCount = 0
            Status = "缺失"
        }
    }
}

# 生成报告
if ($GenerateReport) {
    Write-Host "`n5. 生成监控报告..." -ForegroundColor Yellow
    
    $reportContent = @"
# AI实例监控报告

## 报告摘要
- **报告时间**: $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')
- **总检查次数**: $totalChecks
- **合规率**: ${complianceRate}%
- **活跃AI实例**: $($activeInstances.Count)

## 合规性统计
| 指标 | 数值 | 状态 |
|------|------|------|
| 总检查次数 | $totalChecks | $(if ($totalChecks -gt 0) { '✅' } else { '⚠️' }) |
| 通过次数 | $passedChecks | $(if ($passedChecks -gt 0) { '✅' } else { '⚠️' }) |
| 合规率 | ${complianceRate}% | $(if ($complianceRate -ge 90) { '✅' } elseif ($complianceRate -ge 70) { '⚠️' } else { '❌' }) |
| 活跃实例数 | $($activeInstances.Count) | $(if ($activeInstances.Count -gt 0) { '✅' } else { '⚠️' }) |

## 知识库文件状态
| 文件 | 最后更新时间 | 距现在(小时) | 状态 |
|------|--------------|--------------|------|
$($fileStatus | ForEach-Object { 
    "| $($_.FileName) | $($_.LastWriteTime) | $($_.AgeHours) | $(if ($_.Status -eq '正常') { '✅ 正常' } elseif ($_.Status -eq '需更新') { '⚠️ 需更新' } else { '❌ 缺失' }) |" 
} -join "`n")

## 常规操作记录系统
| 类别 | 文件数量 | 状态 |
|------|----------|------|
$($routineStatus | ForEach-Object { 
    "| $($_.Category) | $($_.FileCount) | $(if ($_.Status -eq '正常') { '✅ 正常' } elseif ($_.Status -eq '需补充') { '⚠️ 需补充' } else { '❌ 缺失' }) |" 
} -join "`n")

## 最近检查记录
| 时间 | AI实例ID | 文件通过率 | 状态 |
|------|----------|------------|------|
$($checkRecords | Select-Object -Last 10 | Sort-Object Timestamp -Descending | ForEach-Object { 
    $fileRate = if ($_.FilesRequired -gt 0) { [math]::Round([int]$_.FilesFound / [int]$_.FilesRequired * 100, 0) } else { 0 }
    "| $($_.Timestamp) | $($_.AIInstanceID) | ${fileRate}% | $(if ($_.CheckPassed -eq 'True') { '✅ 通过' } else { '❌ 失败' }) |" 
} -join "`n")

## 问题与建议
### 主要问题
$(if ($complianceRate -lt 90) { "- ❌ 合规率较低 ($complianceRate%)，需要加强AI实例检查" })
$(if ($fileStatus.Status -contains '缺失') { "- ❌ 有知识库文件缺失" })
$(if ($fileStatus.Status -contains '需更新') { "- ⚠️ 有知识库文件超过24小时未更新" })
$(if ($routineStatus.Status -contains '缺失') { "- ❌ 有常规操作记录目录缺失" })
$(if ($routineStatus.Status -contains '需补充') { "- ⚠️ 有常规操作记录目录内容不足" })

### 改进建议
1. **强制检查机制**: 确保所有AI实例启动时运行检查脚本
2. **定期更新**: 建立知识库定期更新机制
3. **质量监控**: 定期运行本监控系统检查状态
4. **问题响应**: 发现问题时立即通知指挥官

## 下一步行动
1. [ ] 检查合规率低的原因
2. [ ] 修复缺失的文件和目录
3. [ ] 更新过时的知识库内容
4. [ ] 优化AI实例启动检查流程

---
**报告生成**: $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')  
**监控系统版本**: 1.0  
**下次检查**: $(Get-Date).AddHours(6).ToString('yyyy-MM-dd HH:mm:ss')
"@

    $reportContent | Out-File -FilePath $monitorReportPath -Encoding UTF8
    Write-Host "监控报告已生成: $monitorReportPath" -ForegroundColor Green
}

# 检查合规性
if ($CheckCompliance) {
    Write-Host "`n5. 合规性检查..." -ForegroundColor Yellow
    
    $issues = @()
    
    # 检查合规率
    if ($complianceRate -lt 90) {
        $issues += "合规率低于90%: ${complianceRate}%"
    }
    
    # 检查文件缺失
    $missingFiles = $fileStatus | Where-Object { $_.Status -eq "缺失" }
    if ($missingFiles) {
        $issues += "缺失文件: $($missingFiles.FileName -join ', ')"
    }
    
    # 检查文件过时
    $outdatedFiles = $fileStatus | Where-Object { $_.Status -eq "需更新" }
    if ($outdatedFiles) {
        $issues += "文件超过24小时未更新: $($outdatedFiles.FileName -join ', ')"
    }
    
    # 检查目录缺失
    $missingDirs = $routineStatus | Where-Object { $_.Status -eq "缺失" }
    if ($missingDirs) {
        $issues += "缺失目录: $($missingDirs.Category -join ', ')"
    }
    
    if ($issues.Count -eq 0) {
        Write-Host "   ✅ 合规性检查通过" -ForegroundColor Green
    } else {
        Write-Host "   ❌ 发现 $($issues.Count) 个合规性问题:" -ForegroundColor Red
        foreach ($issue in $issues) {
            Write-Host "     • $issue" -ForegroundColor Yellow
        }
    }
}

# 通知问题
if ($NotifyIssues) {
    Write-Host "`n6. 问题通知..." -ForegroundColor Yellow
    # 这里可以集成通知机制，比如发送到飞书或其他渠道
    Write-Host "   通知功能待实现，当前仅显示问题" -ForegroundColor Yellow
}

Write-Host "`n=== 监控完成 ===" -ForegroundColor Cyan
Write-Host "提示: 建议定期运行监控系统检查状态" -ForegroundColor Yellow
Write-Host "命令示例: powershell -File AI实例监控系统.ps1 -GenerateReport" -ForegroundColor White