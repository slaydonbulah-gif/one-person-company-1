@echo off
echo AI Startup Check Test
echo Date: %date% Time: %time%
echo.

echo Checking files...
if exist "C:\Users\win\.openclaw\workspace\MEMORY.md" (
    echo   MEMORY.md - OK
) else (
    echo   MEMORY.md - NOT FOUND
)

if exist "C:\Users\win\.openclaw\workspace\TOOLS.md" (
    echo   TOOLS.md - OK
) else (
    echo   TOOLS.md - NOT FOUND
)

if exist "C:\Users\win\.openclaw\workspace\USER_CUSTOM.md" (
    echo   USER_CUSTOM.md - OK
) else (
    echo   USER_CUSTOM.md - NOT FOUND
)

echo.
echo Check complete.
pause