@echo off
echo === 旧知识库文件夹重命名 ===
echo 时间: %date% %time%
echo.

set "desktop=C:\Users\win\Desktop"
set "old_folder=%desktop%\֪ʶ��"
set "new_folder=%desktop%\KnowledgeBase_Old"

echo 检查旧文件夹...
if exist "%old_folder%" (
    echo 找到旧文件夹: %old_folder%
    
    echo.
    echo 重命名为: %new_folder%
    ren "%old_folder%" "KnowledgeBase_Old"
    
    if exist "%new_folder%" (
        echo ✅ 重命名成功!
        echo.
        echo 新文件夹内容:
        dir "%new_folder%"
    ) else (
        echo ❌ 重命名失败
    )
) else (
    echo ❌ 旧文件夹不存在: %old_folder%
    echo.
    echo 桌面现有文件夹:
    dir "%desktop%" /ad
)

echo.
echo === 完成 ===
pause