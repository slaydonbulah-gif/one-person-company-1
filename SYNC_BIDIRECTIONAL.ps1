# 双向同步脚本
# 同步桌面KnowledgeBase和workspace知识库

param(
    [switch]$Force,
    [switch]$TestOnly,
    [switch]$DesktopToWorkspace,
    [switch]$WorkspaceToDesktop
)

Write-Host "=== 知识库双向同步系统 ===" -ForegroundColor Cyan
Write-Host "时间: $(Get-Date)"
Write-Host "模式: $(if ($Force) { '强制同步' } elseif ($TestOnly) { '测试模式' } elseif ($DesktopToWorkspace) { '桌面→工作区' } elseif ($WorkspaceToDesktop) { '工作区→桌面' } else { '智能双向同步' })"

# 路径
$workspace = "C:\Users\win\.openclaw\workspace"
$desktop_kb = "$([Environment]::GetFolderPath('Desktop'))\KnowledgeBase"

# 检查文件夹
Write-Host "`n1. 检查文件夹..." -ForegroundColor Yellow

if (-not (Test-Path $desktop_kb)) {
    Write-Host "   错误: 桌面KnowledgeBase不存在" -ForegroundColor Red
    Write-Host "   请先运行SYNC_KB_SIMPLE.ps1创建" -ForegroundColor Yellow
    exit 1
}

if (-not (Test-Path $workspace)) {
    Write-Host "   错误: workspace不存在" -ForegroundColor Red
    exit 1
}

Write-Host "   桌面KnowledgeBase: $desktop_kb" -ForegroundColor Green
Write-Host "   Workspace: $workspace" -ForegroundColor Green

# 定义要同步的文件
$sync_files = @(
    @{Name="MEMORY.md"; Desc="战略记忆索引"},
    @{Name="TOOLS.md"; Desc="技术笔记系统"},
    @{Name="USER_CUSTOM.md"; Desc="用户自定义知识库"},
    @{Name="checklist.md"; Desc="防遗忘检查清单"},
    @{Name="HEARTBEAT.md"; Desc="自主工作策略"},
    @{Name="IDENTITY.md"; Desc="AI身份定义"},
    @{Name="SOUL.md"; Desc="AI核心人格"},
    @{Name="USER.md"; Desc="用户信息"},
    @{Name="文件说明.md"; Desc="文件说明文档"}
)

# 同步日志
$log_file = "$workspace\sync_log.txt"
$sync_summary = @()

Write-Host "`n2. 检查文件状态..." -ForegroundColor Yellow

foreach ($file in $sync_files) {
    $desktop_path = "$desktop_kb\$($file.Name)"
    $workspace_path = "$workspace\$($file.Name)"
    
    $desktop_exists = Test-Path $desktop_path
    $workspace_exists = Test-Path $workspace_path
    
    if ($desktop_exists -and $workspace_exists) {
        # 两个都存在，比较修改时间
        $desktop_time = (Get-Item $desktop_path).LastWriteTime
        $workspace_time = (Get-Item $workspace_path).LastWriteTime
        
        $status = if ($desktop_time -gt $workspace_time) {
            "桌面较新"
        } elseif ($workspace_time -gt $desktop_time) {
            "工作区较新"
        } else {
            "已同步"
        }
        
        Write-Host "   ✅ $($file.Name) - $status" -ForegroundColor $(if ($status -eq "已同步") { "Green" } else { "Yellow" })
        
        $sync_summary += [PSCustomObject]@{
            File = $file.Name
            Description = $file.Desc
            DesktopExists = $true
            WorkspaceExists = $true
            DesktopTime = $desktop_time
            WorkspaceTime = $workspace_time
            Status = $status
        }
    } elseif ($desktop_exists -and -not $workspace_exists) {
        # 只在桌面存在
        Write-Host "   ⬆️ $($file.Name) - 仅在桌面存在 (需要同步到工作区)" -ForegroundColor Cyan
        
        $sync_summary += [PSCustomObject]@{
            File = $file.Name
            Description = $file.Desc
            DesktopExists = $true
            WorkspaceExists = $false
            DesktopTime = (Get-Item $desktop_path).LastWriteTime
            WorkspaceTime = $null
            Status = "仅桌面存在"
        }
    } elseif (-not $desktop_exists -and $workspace_exists) {
        # 只在workspace存在
        Write-Host "   ⬇️ $($file.Name) - 仅在工作区存在 (需要同步到桌面)" -ForegroundColor Cyan
        
        $sync_summary += [PSCustomObject]@{
            File = $file.Name
            Description = $file.Desc
            DesktopExists = $false
            WorkspaceExists = $true
            DesktopTime = $null
            WorkspaceTime = (Get-Item $workspace_path).LastWriteTime
            Status = "仅工作区存在"
        }
    } else {
        # 都不存在
        Write-Host "   ❌ $($file.Name) - 文件不存在" -ForegroundColor Gray
        
        $sync_summary += [PSCustomObject]@{
            File = $file.Name
            Description = $file.Desc
            DesktopExists = $false
            WorkspaceExists = $false
            DesktopTime = $null
            WorkspaceTime = $null
            Status = "不存在"
        }
    }
}

# 测试模式只显示不执行
if ($TestOnly) {
    Write-Host "`n=== 测试模式完成 ===" -ForegroundColor Cyan
    Write-Host "共检查 $($sync_files.Count) 个文件" -ForegroundColor White
    exit 0
}

# 执行同步
Write-Host "`n3. 执行同步..." -ForegroundColor Yellow

$sync_actions = @()
$conflicts = @()

foreach ($file in $sync_summary) {
    $desktop_path = "$desktop_kb\$($file.File)"
    $workspace_path = "$workspace\$($file.File)"
    
    switch ($file.Status) {
        "桌面较新" {
            if ($Force -or $DesktopToWorkspace -or (-not $WorkspaceToDesktop)) {
                # 桌面→工作区
                Copy-Item -Path $desktop_path -Destination $workspace_path -Force
                $sync_actions += "⬆️ $($file.File): 桌面→工作区 (用户知识更新)"
                Write-Host "   ⬆️ $($file.File) → 工作区" -ForegroundColor Green
            } else {
                $conflicts += $file.File
            }
        }
        "工作区较新" {
            if ($Force -or $WorkspaceToDesktop -or (-not $DesktopToWorkspace)) {
                # 工作区→桌面
                Copy-Item -Path $workspace_path -Destination $desktop_path -Force
                $sync_actions += "⬇️ $($file.File): 工作区→桌面 (AI知识更新)"
                Write-Host "   ⬇️ $($file.File) → 桌面" -ForegroundColor Green
            } else {
                $conflicts += $file.File
            }
        }
        "仅桌面存在" {
            # 桌面→工作区
            Copy-Item -Path $desktop_path -Destination $workspace_path -Force
            $sync_actions += "➕ $($file.File): 桌面→工作区 (新文件)"
            Write-Host "   ➕ $($file.File) → 工作区" -ForegroundColor Cyan
        }
        "仅工作区存在" {
            # 工作区→桌面
            Copy-Item -Path $workspace_path -Destination $desktop_path -Force
            $sync_actions += "➕ $($file.File): 工作区→桌面 (新文件)"
            Write-Host "   ➕ $($file.File) → 桌面" -ForegroundColor Cyan
        }
        "已同步" {
            Write-Host "   ✅ $($file.File) 已同步" -ForegroundColor Gray
        }
        "不存在" {
            Write-Host "   ❌ $($file.File) 不存在" -ForegroundColor Gray
        }
    }
}

# 处理冲突
if ($conflicts.Count -gt 0) {
    Write-Host "`n⚠️ 发现 $($conflicts.Count) 个冲突:" -ForegroundColor Yellow
    foreach ($conflict in $conflicts) {
        Write-Host "   • $conflict - 两边都有更新，需要手动处理" -ForegroundColor Yellow
    }
    
    if (-not $Force) {
        Write-Host "`n使用 -Force 参数强制同步，或指定方向:" -ForegroundColor White
        Write-Host "   -DesktopToWorkspace: 桌面→工作区 (用户知识优先)" -ForegroundColor Gray
        Write-Host "   -WorkspaceToDesktop: 工作区→桌面 (AI知识优先)" -ForegroundColor Gray
    }
}

# 记录同步
if ($sync_actions.Count -gt 0) {
    $log_entry = @"
=== 同步记录 ===
时间: $(Get-Date)
模式: $(if ($Force) { '强制' } elseif ($DesktopToWorkspace) { '桌面→工作区' } elseif ($WorkspaceToDesktop) { '工作区→桌面' } else { '智能双向' })
操作: $($sync_actions.Count) 个文件

$($sync_actions -join "`n")

=== 同步完成 ===

"@
    
    $log_entry | Out-File -FilePath $log_file -Append -Encoding UTF8
}

# 总结
Write-Host "`n=== 同步完成 ===" -ForegroundColor Cyan
Write-Host "检查文件: $($sync_files.Count)" -ForegroundColor White
Write-Host "同步操作: $($sync_actions.Count)" -ForegroundColor $(if ($sync_actions.Count -gt 0) { "Green" } else { "Gray" })
Write-Host "冲突文件: $($conflicts.Count)" -ForegroundColor $(if ($conflicts.Count -eq 0) { "Green" } else { "Yellow" })

if ($sync_actions.Count -gt 0) {
    Write-Host "`n同步操作:" -ForegroundColor White
    foreach ($action in $sync_actions) {
        Write-Host "   $action" -ForegroundColor Gray
    }
}

Write-Host "`n日志文件: $log_file" -ForegroundColor Green
Write-Host "=== 系统就绪 ===" -ForegroundColor Cyan