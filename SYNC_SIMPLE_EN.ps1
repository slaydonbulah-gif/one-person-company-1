# Simple English Sync Script
# No Chinese characters to avoid encoding issues

Write-Host "=== KNOWLEDGE BASE SYNC ===" -ForegroundColor Cyan
Write-Host "Time: $(Get-Date)"

# Paths
$workspace = "C:\Users\win\.openclaw\workspace"
$desktop_kb = "$([Environment]::GetFolderPath('Desktop'))\KnowledgeBase"

# Check folders
Write-Host "`n1. Checking folders..." -ForegroundColor Yellow

if (-not (Test-Path $desktop_kb)) {
    Write-Host "   ERROR: Desktop KnowledgeBase not found" -ForegroundColor Red
    exit 1
}

Write-Host "   Desktop: $desktop_kb" -ForegroundColor Green
Write-Host "   Workspace: $workspace" -ForegroundColor Green

# Core files to check
$core_files = @(
    "MEMORY.md",
    "TOOLS.md",
    "USER_CUSTOM.md",
    "checklist.md",
    "HEARTBEAT.md",
    "IDENTITY.md",
    "SOUL.md",
    "USER.md"
)

Write-Host "`n2. Checking files..." -ForegroundColor Yellow

foreach ($file in $core_files) {
    $desktop_file = "$desktop_kb\$file"
    $workspace_file = "$workspace\$file"
    
    $desktop_exists = Test-Path $desktop_file
    $workspace_exists = Test-Path $workspace_file
    
    if ($desktop_exists -and $workspace_exists) {
        # Compare timestamps
        $desktop_time = (Get-Item $desktop_file).LastWriteTime
        $workspace_time = (Get-Item $workspace_file).LastWriteTime
        
        if ($desktop_time -gt $workspace_time) {
            # Desktop is newer - user updated knowledge
            Copy-Item -Path $desktop_file -Destination $workspace_file -Force
            Write-Host "   UPLOAD: $file (user knowledge -> AI)" -ForegroundColor Green
        } elseif ($workspace_time -gt $desktop_time) {
            # Workspace is newer - AI updated knowledge
            Copy-Item -Path $workspace_file -Destination $desktop_file -Force
            Write-Host "   DOWNLOAD: $file (AI knowledge -> desktop)" -ForegroundColor Blue
        } else {
            Write-Host "   SYNCED: $file" -ForegroundColor Gray
        }
    } elseif ($desktop_exists -and -not $workspace_exists) {
        # Only in desktop - upload to workspace
        Copy-Item -Path $desktop_file -Destination $workspace_file -Force
        Write-Host "   NEW UPLOAD: $file (desktop -> workspace)" -ForegroundColor Cyan
    } elseif (-not $desktop_exists -and $workspace_exists) {
        # Only in workspace - download to desktop
        Copy-Item -Path $workspace_file -Destination $desktop_file -Force
        Write-Host "   NEW DOWNLOAD: $file (workspace -> desktop)" -ForegroundColor Cyan
    } else {
        Write-Host "   MISSING: $file" -ForegroundColor Gray
    }
}

# Check user-added files
Write-Host "`n3. Checking user-added files..." -ForegroundColor Yellow

$user_files = Get-ChildItem -Path $desktop_kb -File | Where-Object {
    $_.Extension -in ".md", ".txt" -and $_.Name -notin $core_files
}

if ($user_files.Count -gt 0) {
    Write-Host "   Found $($user_files.Count) user files:" -ForegroundColor Green
    
    foreach ($file in $user_files) {
        $workspace_target = "$workspace\$($file.Name)"
        
        if (-not (Test-Path $workspace_target)) {
            # New user file - upload to workspace
            Copy-Item -Path $file.FullName -Destination $workspace_target -Force
            Write-Host "   UPLOAD USER: $($file.Name)" -ForegroundColor Green
        } else {
            # Compare timestamps
            $desktop_time = $file.LastWriteTime
            $workspace_time = (Get-Item $workspace_target).LastWriteTime
            
            if ($desktop_time -gt $workspace_time) {
                Copy-Item -Path $file.FullName -Destination $workspace_target -Force
                Write-Host "   UPDATE USER: $($file.Name)" -ForegroundColor Green
            } else {
                Write-Host "   SYNCED USER: $($file.Name)" -ForegroundColor Gray
            }
        }
    }
} else {
    Write-Host "   No additional user files found" -ForegroundColor Gray
}

# Summary
Write-Host "`n=== SYNC COMPLETE ===" -ForegroundColor Cyan
Write-Host "Core files checked: $($core_files.Count)" -ForegroundColor White
Write-Host "User files found: $($user_files.Count)" -ForegroundColor White

Write-Host "`nNext steps:" -ForegroundColor Yellow
Write-Host "1. Edit desktop files to add your knowledge" -ForegroundColor White
Write-Host "2. Run this script again to sync" -ForegroundColor White
Write-Host "3. AI will use your knowledge in next conversation" -ForegroundColor White

Write-Host "`nDesktop location: $desktop_kb" -ForegroundColor Green