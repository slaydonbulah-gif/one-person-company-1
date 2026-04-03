# SYNC FULL KNOWLEDGE BASE
# Sync all files to desktop KnowledgeBase

Write-Host "=== FULL KNOWLEDGE BASE SYNC ===" -ForegroundColor Cyan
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

# All files to sync
$files = @(
    "$workspace\MEMORY.md",
    "$workspace\TOOLS.md", 
    "$workspace\USER_CUSTOM.md",
    "$workspace\memory\checklist.md",
    "$workspace\HEARTBEAT.md",
    "$workspace\IDENTITY.md",
    "$workspace\SOUL.md",
    "$workspace\USER.md",
    "$workspace\文件说明.md",
    "$workspace\knowledge-base-shortcuts.md",
    "$workspace\AI_CHECK_FIXED.ps1"
)

Write-Host "`nSyncing files..." -ForegroundColor Yellow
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

# Copy sync script to desktop
$sync_script = @'
# Quick sync from desktop
# Run this to update desktop knowledge base

Write-Host "Updating desktop knowledge base..." -ForegroundColor Cyan
$desktop = [Environment]::GetFolderPath("Desktop")
$workspace = "C:\Users\win\.openclaw\workspace"
$sync_main = "$workspace\SYNC_KB_FULL.ps1"

if (Test-Path $sync_main) {
    & $sync_main
} else {
    Write-Host "Main sync script not found: $sync_main" -ForegroundColor Red
    Write-Host "Please run sync from workspace directory." -ForegroundColor Yellow
}
'@

$sync_script | Out-File -FilePath "$desktop_kb\UPDATE_NOW.ps1" -Encoding ASCII

# Create README
$readme = @"
DESKTOP KNOWLEDGE BASE
======================

Sync time: $(Get-Date)
Files synced: $synced
Location: $desktop_kb

This folder contains AI knowledge base files.
Run UPDATE_NOW.ps1 to sync latest files.

Files included:
- MEMORY.md - Strategic memory index
- TOOLS.md - Technical notes and paths
- USER_CUSTOM.md - User custom knowledge
- checklist.md - Anti-forgetting checklist
- HEARTBEAT.md - Autonomous work strategy
- IDENTITY.md - AI identity definition
- SOUL.md - AI core personality
- USER.md - User information
- knowledge-base-shortcuts.md - Desktop guide
- AI_CHECK_FIXED.ps1 - AI startup check script

To update files:
1. Run UPDATE_NOW.ps1 in this folder
2. Or run SYNC_KB_FULL.ps1 in workspace

To add your own knowledge:
1. Create new .md files in this folder
2. Notify AI commander about new files
3. AI will learn from your additions
"@

$readme | Out-File -FilePath "$desktop_kb\README_FULL.txt" -Encoding ASCII

Write-Host "`n=== SYNC COMPLETE ===" -ForegroundColor Cyan
Write-Host "Files: $synced"
Write-Host "Path: $desktop_kb"
Write-Host "Run UPDATE_NOW.ps1 to update again." -ForegroundColor Green