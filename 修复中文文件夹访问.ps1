# 修复中文文件夹访问问题
# 尝试多种方法访问 ֪ʶ�� 文件夹

Write-Host "=== 中文文件夹访问修复 ===" -ForegroundColor Cyan
Write-Host "时间: $(Get-Date)"

$desktop = [Environment]::GetFolderPath("Desktop")
Write-Host "桌面路径: $desktop" -ForegroundColor Green

# 方法1: 直接尝试访问
Write-Host "`n方法1: 直接访问..." -ForegroundColor Yellow
$path1 = "$desktop\֪ʶ��"
Write-Host "尝试路径: $path1" -ForegroundColor Gray

if (Test-Path $path1) {
    Write-Host "✅ 直接访问成功!" -ForegroundColor Green
    $files = Get-ChildItem -Path $path1
    Write-Host "文件夹内容 ($($files.Count) 个项目):" -ForegroundColor Green
    foreach ($file in $files) {
        Write-Host "  • $($file.Name) ($($file.Length) 字节)" -ForegroundColor White
    }
} else {
    Write-Host "❌ 直接访问失败" -ForegroundColor Red
}

# 方法2: 使用通配符匹配
Write-Host "`n方法2: 通配符匹配..." -ForegroundColor Yellow
try {
    $folders = Get-ChildItem -Path $desktop -Directory -ErrorAction Stop
    $matched = $folders | Where-Object { $_.Name -match "֪ʶ" }
    
    if ($matched) {
        Write-Host "✅ 找到匹配的文件夹:" -ForegroundColor Green
        foreach ($folder in $matched) {
            Write-Host "  • $($folder.Name)" -ForegroundColor White
            $folder_files = Get-ChildItem -Path $folder.FullName
            Write-Host "    包含 $($folder_files.Count) 个文件:" -ForegroundColor Gray
            foreach ($file in $folder_files) {
                Write-Host "      - $($file.Name)" -ForegroundColor Gray
            }
        }
    } else {
        Write-Host "❌ 未找到匹配的文件夹" -ForegroundColor Yellow
    }
} catch {
    Write-Host "❌ 通配符匹配失败: $_" -ForegroundColor Red
}

# 方法3: 编码转换
Write-Host "`n方法3: 编码转换..." -ForegroundColor Yellow
try {
    # 尝试UTF-8转换
    $bytes = [System.Text.Encoding]::UTF8.GetBytes("֪ʶ��")
    $path_utf8 = [System.Text.Encoding]::Default.GetString($bytes)
    $full_path = "$desktop\$path_utf8"
    
    Write-Host "转换后路径: $full_path" -ForegroundColor Gray
    
    if (Test-Path $full_path) {
        Write-Host "✅ 编码转换访问成功!" -ForegroundColor Green
        $files = Get-ChildItem -Path $full_path
        Write-Host "文件夹内容:" -ForegroundColor Green
        foreach ($file in $files) {
            Write-Host "  • $($file.Name)" -ForegroundColor White
        }
    } else {
        Write-Host "❌ 编码转换访问失败" -ForegroundColor Red
    }
} catch {
    Write-Host "❌ 编码转换失败: $_" -ForegroundColor Red
}

# 方法4: 列出所有桌面文件夹
Write-Host "`n方法4: 列出所有桌面文件夹..." -ForegroundColor Yellow
try {
    $all_folders = Get-ChildItem -Path $desktop -Directory -ErrorAction Stop
    Write-Host "桌面共有 $($all_folders.Count) 个文件夹:" -ForegroundColor Green
    
    foreach ($folder in $all_folders) {
        $name_bytes = [System.Text.Encoding]::Default.GetBytes($folder.Name)
        $name_hex = [System.BitConverter]::ToString($name_bytes) -replace '-', ' '
        Write-Host "  • '$($folder.Name)' (编码: $name_hex)" -ForegroundColor $(if ($folder.Name -match "֪ʶ") { "Green" } else { "Gray" })
    }
} catch {
    Write-Host "❌ 列出文件夹失败: $_" -ForegroundColor Red
}

# 方法5: 使用短路径名 (8.3格式)
Write-Host "`n方法5: 使用短路径名..." -ForegroundColor Yellow
try {
    # 获取桌面所有文件夹的短路径
    $cmd_output = cmd /c "dir /x `"$desktop`" /ad"
    Write-Host "短路径列表:" -ForegroundColor Green
    Write-Host $cmd_output -ForegroundColor Gray
} catch {
    Write-Host "❌ 短路径获取失败: $_" -ForegroundColor Red
}

Write-Host "`n=== 修复完成 ===" -ForegroundColor Cyan
Write-Host "总结: " -ForegroundColor White -NoNewline

if (Test-Path $path1) {
    Write-Host "✅ 文件夹可访问" -ForegroundColor Green
} else {
    Write-Host "❌ 需要其他方法访问" -ForegroundColor Red
    Write-Host "建议: 请用户提供具体文件名，或重命名文件夹" -ForegroundColor Yellow
}