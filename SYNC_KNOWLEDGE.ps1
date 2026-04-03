# SYNC KNOWLEDGE BASE TO DESKTOP
# Sync all knowledge base files to desktop folder

Write-Host "=== KNOWLEDGE BASE SYNC ===" -ForegroundColor Cyan
Write-Host "Time: $(Get-Date)"

# Paths
$workspace = "C:\Users\win\.openclaw\workspace"
$desktop = [Environment]::GetFolderPath("Desktop")
$desktop_kb = "$desktop\KnowledgeBase"

# Create desktop knowledge base folder
if (-not (Test-Path $desktop_kb)) {
    New-Item -ItemType Directory -Path $desktop_kb -Force | Out-Null
    Write-Host "Created desktop knowledge base folder: $desktop_kb" -ForegroundColor Green
} else {
    Write-Host "Desktop knowledge base folder exists: $desktop_kb" -ForegroundColor Green
}

# Core knowledge base files to sync
$kb_files = @(
    @{Source="$workspace\MEMORY.md"; Target="$desktop_kb\MEMORY.md"; Description="Strategic Memory Index"},
    @{Source="$workspace\TOOLS.md"; Target="$desktop_kb\TOOLS.md"; Description="Tools and Technical Notes"},
    @{Source="$workspace\USER_CUSTOM.md"; Target="$desktop_kb\USER_CUSTOM.md"; Description="User Custom Knowledge"},
    @{Source="$workspace\memory\checklist.md"; Target="$desktop_kb\checklist.md"; Description="Anti-Forgetting Checklist"},
    @{Source="$workspace\HEARTBEAT.md"; Target="$desktop_kb\HEARTBEAT.md"; Description="Autonomous Work Strategy"},
    @{Source="$workspace\IDENTITY.md"; Target="$desktop_kb\IDENTITY.md"; Description="AI Identity Definition"},
    @{Source="$workspace\SOUL.md"; Target="$desktop_kb\SOUL.md"; Description="AI Core Personality"},
    @{Source="$workspace\USER.md"; Target="$desktop_kb\USER.md"; Description="User Information"},
    @{Source="$workspace\文件说明.md"; Target="$desktop_kb\文件说明.md"; Description="File Descriptions (Chinese)"}
)

# Project files to sync
$project_files = @(
    @{Source="$workspace\一人公司项目\项目总览.md"; Target="$desktop_kb\项目总览.md"; Description="Project Overview"},
    @{Source="$workspace\一人公司项目\项目积木清单.md"; Target="$desktop_kb\项目积木清单.md"; Description="Project Building Blocks"},
    @{Source="$workspace\一人公司项目\项目进度表.md"; Target="$desktop_kb\项目进度表.md"; Description="Project Progress Table"},
    @{Source="$workspace\一人公司项目\项目改进意见.md"; Target="$desktop_kb\项目改进意见.md"; Description="Project Improvement Suggestions"},
    @{Source="$workspace\一人公司项目\使用意见收集.md"; Target="$desktop_kb\使用意见收集.md"; Description="User Feedback Collection"},
    @{Source="$workspace\一人公司项目\文件说明.md"; Target="$desktop_kb\项目文件说明.md"; Description="Project File Descriptions"}
)

# Routine operation records
$routine_files = @(
    @{Source="$workspace\常规操作记录\README.md"; Target="$desktop_kb\常规操作记录系统总览.md"; Description="Routine Operations System Overview"}
)

# Sync files
Write-Host "`nSYNCING CORE KNOWLEDGE FILES..." -ForegroundColor Yellow
$synced = 0
$total = $kb_files.Count + $project_files.Count + $routine_files.Count

foreach ($file in $kb_files) {
    if (Test-Path $file.Source) {
        Copy-Item -Path $file.Source -Destination $file.Target -Force
        Write-Host "  [SYNC] $($file.Description)" -ForegroundColor Green
        $synced++
    } else {
        Write-Host "  [MISS] $($file.Description) - Source not found" -ForegroundColor Yellow
    }
}

Write-Host "`nSYNCING PROJECT FILES..." -ForegroundColor Yellow
foreach ($file in $project_files) {
    if (Test-Path $file.Source) {
        Copy-Item -Path $file.Source -Destination $file.Target -Force
        Write-Host "  [SYNC] $($file.Description)" -ForegroundColor Green
        $synced++
    } else {
        Write-Host "  [MISS] $($file.Description) - Source not found" -ForegroundColor Yellow
    }
}

Write-Host "`nSYNCING ROUTINE OPERATIONS FILES..." -ForegroundColor Yellow
foreach ($file in $routine_files) {
    if (Test-Path $file.Source) {
        Copy-Item -Path $file.Source -Destination $file.Target -Force
        Write-Host "  [SYNC] $($file.Description)" -ForegroundColor Green
        $synced++
    } else {
        Write-Host "  [MISS] $($file.Description) - Source not found" -ForegroundColor Yellow
    }
}

# Create README for desktop knowledge base
$readme_content = @"
# 桌面知识库系统

## 📋 系统说明
这是AI知识库系统的桌面镜像版本，包含所有核心知识库文件，便于您随时检查和更新。

## 📁 包含文件
### 核心知识库
- **MEMORY.md** - 战略记忆索引，包含项目目标、资金状态、用户偏好
- **TOOLS.md** - 工具和技术笔记，包含文件路径、技术决策
- **USER_CUSTOM.md** - 用户自定义知识库，您的个性化偏好
- **checklist.md** - 防遗忘检查清单，防止AI失忆
- **HEARTBEAT.md** - 自主工作策略，定义AI何时工作
- **IDENTITY.md** - AI身份定义，我是谁、做什么
- **SOUL.md** - AI核心人格，行为准则和价值观
- **USER.md** - 用户信息，包含基本信息和偏好
- **文件说明.md** - 所有文件的中文说明

### 项目文档
- **项目总览.md** - 一人公司项目总体介绍
- **项目积木清单.md** - 完整的技术架构积木清单
- **项目进度表.md** - 实时任务进度跟踪表
- **项目改进意见.md** - 技术改进和建议收集
- **使用意见收集.md** - 用户反馈和问题报告
- **项目文件说明.md** - 项目文件详细说明

### 常规操作记录
- **常规操作记录系统总览.md** - 常规检查和故障排除系统总览

## 🔄 使用说明
### 如何检查
1. 打开本文件夹即可查看所有知识库文件
2. 使用文本编辑器打开任何.md文件查看内容
3. 重点关注MEMORY.md中的资金状态和项目优先级

### 如何更新
1. 编辑您想更新的.md文件
2. AI系统会自动检测更改并同步到工作区
3. 或者通知AI指挥官进行手动更新

### 如何增加
1. 在本文件夹中创建新的.md文件
2. 按照现有格式编写内容
3. 通知AI系统有新知识需要学习

## 📊 系统状态
- **同步时间**: $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')
- **同步文件数**: $synced/$total
- **系统版本**: 2026-03-17
- **维护状态**: 活跃维护中

## ⚠️ 重要提醒
1. **不要删除文件**: 这些文件是AI系统运行的基础
2. **定期检查**: 建议每日检查MEMORY.md中的资金状态
3. **及时更新**: 发现信息过时请立即更新
4. **备份重要**: 本文件夹应定期备份

## 🤝 联系方式
- **AI指挥官**: 总指挥·指挥官
- **项目状态**: 查看项目进度表.md
- **问题报告**: 编辑使用意见收集.md

---
**系统创建**: 2026-03-17  
**最后同步**: $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')  
**同步脚本**: SYNC_KNOWLEDGE.ps1  
**下次检查**: 建议每日检查一次
"@

$readme_content | Out-File -FilePath "$desktop_kb\README.md" -Encoding UTF8
Write-Host "`nCREATED README.md in desktop knowledge base" -ForegroundColor Green

# Create sync script in desktop folder
$sync_script = @'
# Quick sync script for desktop knowledge base
# Run this to sync latest knowledge base files

param(
    [switch]$Force,
    [switch]$TestOnly
)

Write-Host "Desktop Knowledge Base Sync" -ForegroundColor Cyan

if ($TestOnly) {
    Write-Host "Test mode - checking files only" -ForegroundColor Yellow
    # Just check what would be synced
    Get-ChildItem -Path $PSScriptRoot -Filter "*.md" | ForEach-Object {
        Write-Host "  Found: $($_.Name)" -ForegroundColor Gray
    }
} else {
    Write-Host "Running sync from workspace..." -ForegroundColor Yellow
    $workspace = "C:\Users\win\.openclaw\workspace"
    $sync_main = "$workspace\SYNC_KNOWLEDGE.ps1"
    
    if (Test-Path $sync_main) {
        & $sync_main
    } else {
        Write-Host "Error: Main sync script not found at $sync_main" -ForegroundColor Red
    }
}
'@

$sync_script | Out-File -FilePath "$desktop_kb\SYNC_NOW.ps1" -Encoding UTF8
Write-Host "CREATED SYNC_NOW.ps1 in desktop knowledge base" -ForegroundColor Green

# Results
Write-Host "`n=== SYNC COMPLETE ===" -ForegroundColor Cyan
Write-Host "Files synced: $synced/$total"
Write-Host "Desktop location: $desktop_kb"
Write-Host "READY: You can now check knowledge base files on desktop" -ForegroundColor Green

# Create shortcut if requested
Write-Host "`nTo quickly access desktop knowledge base:" -ForegroundColor Yellow
Write-Host "1. Open: $desktop_kb" -ForegroundColor White
Write-Host "2. Check README.md for system overview" -ForegroundColor White
Write-Host "3. Run SYNC_NOW.ps1 to update files" -ForegroundColor White