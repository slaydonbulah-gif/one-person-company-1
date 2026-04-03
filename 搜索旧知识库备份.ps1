# 搜索旧知识库备份文件

Write-Host "搜索旧知识库备份..." -ForegroundColor Cyan
$workspace = "C:\Users\win\.openclaw\workspace"

# 搜索可能包含旧知识库内容的文件
$keywords = @("֪ʶ", "知识库", "知识", "旧版", "备份", "项目核心")

foreach ($keyword in $keywords) {
    Write-Host "`n搜索关键词: $keyword" -ForegroundColor Yellow
    
    try {
        # 搜索文件内容
        $files = Get-ChildItem -Path $workspace -Recurse -Include "*.md", "*.txt" -File -ErrorAction SilentlyContinue | 
                 Select-String -Pattern $keyword -ErrorAction SilentlyContinue |
                 Select-Object -Unique Path
        
        if ($files) {
            Write-Host "找到 $($files.Count) 个相关文件:" -ForegroundColor Green
            foreach ($file in $files) {
                Write-Host "  • $($file.Path)" -ForegroundColor White
            }
        } else {
            Write-Host "  未找到包含 '$keyword' 的文件" -ForegroundColor Gray
        }
    } catch {
        Write-Host "  搜索失败: $_" -ForegroundColor Red
    }
}

# 搜索特定可能文件名
Write-Host "`n搜索可能文件名..." -ForegroundColor Yellow
$possible_names = @(
    "*知识库*", "*知识*", "*旧版*", "*备份*", 
    "*project*", "*core*", "*重要*", "*核心*"
)

foreach ($pattern in $possible_names) {
    try {
        $files = Get-ChildItem -Path $workspace -Recurse -Filter $pattern -File -ErrorAction SilentlyContinue
        if ($files) {
            Write-Host "找到匹配 '$pattern' 的文件:" -ForegroundColor Green
            foreach ($file in $files) {
                Write-Host "  • $($file.Name) (路径: $($file.FullName))" -ForegroundColor White
            }
        }
    } catch {
        # 忽略错误
    }
}

Write-Host "`n=== 搜索完成 ===" -ForegroundColor Cyan