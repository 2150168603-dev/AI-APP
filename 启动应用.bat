@echo off
echo ========================================
echo    AI 聊天应用 - 本地服务器
echo ========================================
echo.
echo 正在启动服务器...
echo.
cd /d "%~dp0"
start http://localhost:3000
node server.cjs
pause
