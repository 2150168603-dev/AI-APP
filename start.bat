@echo off
echo 正在启动 AI APP...
echo.

REM 检查是否已构建
if not exist "dist\index.html" (
    echo 检测到未构建，正在构建项目...
    call npm run build
    echo.
)

echo 启动服务器...
node server.cjs
