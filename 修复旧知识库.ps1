# 修复旧知识库文件夹编码问题
# 检查并统一新旧知识库文件夹

Write-Host "=== 知识库文件夹修复与统一 ===" -ForegroundColor Cyan
Write-Host "时间: $(Get-Date)"

# 路径
$desktop = [Environment]::GetFolderPath("Desktop")
$old_kb = "$desktop\֪ʶ��"  # 旧中文名文件夹
$new_kb = "$desktop\KnowledgeBase"  # 新英文名文件夹

Write-Host "`n1. 检查文件夹状态..." -ForegroundColor Yellow

# 检查旧文件夹
if (Test-Path $old_kb) {
    Write-Host "   旧知识库文件夹存在: $old_kb" -ForegroundColor Green
    
    # 尝试列出内容
    try {
        $old_files = Get-ChildItem -Path $old_kb -ErrorAction Stop
        Write-Host "   包含 $($old_files.Count) 个文件" -ForegroundColor Green
        
        foreach ($file in $old_files) {
            Write-Host "     - $($file.Name)" -ForegroundColor Gray
        }
    } catch {
        Write-Host "   无法读取内容 (编码问题)" -ForegroundColor Red
    }
} else {
    Write-Host "   旧知识库文件夹不存在" -ForegroundColor Yellow
}

# 检查新文件夹
if (Test-Path $new_kb) {
    Write-Host "`n   新知识库文件夹存在: $new_kb" -ForegroundColor Green
    
    $new_files = Get-ChildItem -Path $new_kb
    Write-Host "   包含 $($new_files.Count) 个文件" -ForegroundColor Green
} else {
    Write-Host "   新知识库文件夹不存在" -ForegroundColor Red
}

# 修复方案
Write-Host "`n2. 修复方案..." -ForegroundColor Yellow

if (Test-Path $old_kb) {
    # 方案A: 重命名旧文件夹解决编码问题
    $fixed_name = "$desktop\知识库_旧版"
    
    Write-Host "   方案A: 重命名旧文件夹" -ForegroundColor White
    Write-Host "     从: $old_kb" -ForegroundColor Gray
    Write-Host "     到: $fixed_name" -ForegroundColor Gray
    
    # 方案B: 合并内容到新文件夹
    Write-Host "`n   方案B: 合并内容到新文件夹" -ForegroundColor White
    Write-Host "     来源: $old_kb" -ForegroundColor Gray
    Write-Host "     目标: $new_kb" -ForegroundColor Gray
    
    # 方案C: 保持两个文件夹，建立符号链接
    Write-Host "`n   方案C: 建立符号链接" -ForegroundColor White
    Write-Host "     链接: $old_kb → $new_kb" -ForegroundColor Gray
} else {
    Write-Host "   无需修复，旧文件夹不存在" -ForegroundColor Green
}

# 建议
Write-Host "`n3. 建议..." -ForegroundColor Cyan
Write-Host "   ✅ 继续使用: $new_kb (无编码问题)" -ForegroundColor Green
Write-Host "   🔄 如需修复旧文件夹，请告知具体方案" -ForegroundColor Yellow

Write-Host "`n=== 检查完成 ===" -ForegroundColor Cyan