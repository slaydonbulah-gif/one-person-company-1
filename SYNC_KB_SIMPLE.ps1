# SYNC KNOWLEDGE BASE SIMPLE VERSION
# Avoid encoding issues

Write-Host "=== KNOWLEDGE BASE SYNC ===" -ForegroundColor Cyan
Write-Host "Time: $(Get-Date)"

# Paths
$workspace = "C:\Users\win\.openclaw\workspace"
$desktop = [Environment]::GetFolderPath("Desktop")
$desktop_kb = "$desktop\KnowledgeBase"

# Create folder
if (-not (Test-Path $desktop_kb)) {
    New-Item -ItemType Directory -Path $desktop_kb -Force | Out-Null
    Write-Host "Created: $desktop_kb" -ForegroundColor Green
} else {
    Write-Host "Exists: $desktop_kb" -ForegroundColor Green
}

# Simple file sync list
$files = @(
    "$workspace\MEMORY.md",
    "$workspace\TOOLS.md", 
    "$workspace\USER_CUSTOM.md",
    "$workspace\memory\checklist.md",
    "$workspace\HEARTBEAT.md",
    "$workspace\IDENTITY.md",
    "$workspace\SOUL.md",
    "$workspace\USER.md"
)

Write-Host "`nSyncing core files..." -ForegroundColor Yellow
$synced = 0

foreach ($src in $files) {
    if (Test-Path $src) {
        $name = Split-Path $src -Leaf
        $dst = "$desktop_kb\$name"
        Copy-Item -Path $src -Destination $dst -Force
        Write-Host "  OK: $name" -ForegroundColor Green
        $synced++
    } else {
        $name = Split-Path $src -Leaf
        Write-Host "  NO: $name" -ForegroundColor Yellow
    }
}

# Create simple README
$readme = @"
Desktop Knowledge Base
======================
Sync time: $(Get-Date)

Files synced: $synced
Location: $desktop_kb

This folder contains AI knowledge base files.
"@

$readme | Out-File -FilePath "$desktop_kb\README.txt" -Encoding ASCII

Write-Host "`n=== SYNC DONE ===" -ForegroundColor Cyan
Write-Host "Files: $synced"
Write-Host "Path: $desktop_kb"