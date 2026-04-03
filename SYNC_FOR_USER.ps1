# 用户友好同步脚本
# 简单易用的双向同步

Write-Host "=== 知识库同步 (用户版) ===" -ForegroundColor Cyan
Write-Host "时间: $(Get-Date)"
Write-Host "说明: 同步桌面KnowledgeBase和工作区知识库" -ForegroundColor White

# 检查文件状态
Write-Host "`n1. 检查您的知识文件..." -ForegroundColor Yellow

$desktop_kb = "$([Environment]::GetFolderPath('Desktop'))\KnowledgeBase"

if (-not (Test-Path $desktop_kb)) {
    Write-Host "   错误: 桌面KnowledgeBase文件夹不存在" -ForegroundColor Red
    Write-Host "   请先创建文件夹或联系AI指挥官" -ForegroundColor Yellow
    exit 1
}

# 检查用户可能添加的文件
$user_files = Get-ChildItem -Path $desktop_kb -Filter "*.md" -File

Write-Host "   找到 $($user_files.Count) 个知识文件:" -ForegroundColor Green

foreach ($file in $user_files) {
    $size_kb = [math]::Round($file.Length / 1KB, 2)
    Write-Host "   • $($file.Name) (${size_kb}KB)" -ForegroundColor Gray
}

# 检查USER_CUSTOM.md
$user_custom = "$desktop_kb\USER_CUSTOM.md"
if (Test-Path $user_custom) {
    $content = Get-Content $user_custom -TotalCount 5
    Write-Host "`n2. 您的个性化知识摘要:" -ForegroundColor Yellow
    foreach ($line in $content) {
        if ($line.Trim() -ne "") {
            Write-Host "   $line" -ForegroundColor White
        }
    }
} else {
    Write-Host "`n2. 未找到USER_CUSTOM.md文件" -ForegroundColor Yellow
    Write-Host "   建议: 创建此文件记录您的个性化知识" -ForegroundColor White
}

# 同步选项
Write-Host "`n3. 同步选项:" -ForegroundColor Cyan
Write-Host "   [1] 自动双向同步 (推荐)" -ForegroundColor Green
Write-Host "   [2] 上传我的知识到AI (桌面→工作区)" -ForegroundColor Cyan
Write-Host "   [3] 下载AI知识到桌面 (工作区→桌面)" -ForegroundColor Blue
Write-Host "   [4] 仅检查不执行" -ForegroundColor Gray

$choice = Read-Host "`n选择 (1-4，默认1)"

switch ($choice) {
    "2" {
        Write-Host "执行: 上传您的知识到AI..." -ForegroundColor Cyan
        powershell -ExecutionPolicy Bypass -File "$PSScriptRoot\SYNC_BIDIRECTIONAL.ps1" -DesktopToWorkspace
    }
    "3" {
        Write-Host "执行: 下载AI知识到桌面..." -ForegroundColor Blue
        powershell -ExecutionPolicy Bypass -File "$PSScriptRoot\SYNC_BIDIRECTIONAL.ps1" -WorkspaceToDesktop
    }
    "4" {
        Write-Host "检查模式..." -ForegroundColor Gray
        powershell -ExecutionPolicy Bypass -File "$PSScriptRoot\SYNC_BIDIRECTIONAL.ps1" -TestOnly
    }
    default {
        Write-Host "执行: 自动双向同步..." -ForegroundColor Green
        powershell -ExecutionPolicy Bypass -File "$PSScriptRoot\SYNC_BIDIRECTIONAL.ps1"
    }
}

# 使用指南
Write-Host "`n=== 使用指南 ===" -ForegroundColor Cyan
Write-Host "如何添加知识:" -ForegroundColor White
Write-Host "1. 编辑: $desktop_kb\USER_CUSTOM.md" -ForegroundColor Gray
Write-Host "2. 或创建新文件: $desktop_kb\您的知识.md" -ForegroundColor Gray
Write-Host "3. 运行本脚本同步到AI" -ForegroundColor Gray

Write-Host "`n建议添加的知识:" -ForegroundColor Yellow
Write-Host "• 饮食偏好 (喜欢/讨厌的食物)" -ForegroundColor White
Write-Host "• 工作习惯 (沟通方式、决策偏好)" -ForegroundColor White
Write-Host "• 设计偏好 (颜色、风格、UI要求)" -ForegroundColor White
Write-Host "• 项目需求 (业务目标、技术要求)" -ForegroundColor White

Write-Host "`n=== 同步完成 ===" -ForegroundColor Cyan
Write-Host "提示: 下次对话时AI将使用您添加的知识" -ForegroundColor Green