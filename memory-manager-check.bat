@echo off
REM 使用 Git Bash 运行 memory manager detect.sh 脚本
"C:\Program Files\Git\bin\bash.exe" -c "cd /c/Users/win/.openclaw/skills/memory-manager-1.0.0 && ./detect.sh"
REM 如果检测到警告或危险，可以记录到日志文件
REM 这里我们只是运行检测，心跳机制会处理后续操作