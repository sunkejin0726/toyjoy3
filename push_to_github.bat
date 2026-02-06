@echo off
setlocal

:: ==========================================
:: [ToyJoy] GitHub Update & Sync Script
:: ==========================================

:: 检查 Git 是否安装
where git >nul 2>nul
if %ERRORLEVEL% neq 0 (
    echo [错误] 未在您的电脑上检测到 Git。
    pause
    exit /b
)

:: 初始化或检查仓库
if not exist .git (
    echo [ToyJoy] 初始化 Git 仓库...
    git init
)

echo [ToyJoy] 正在同步最新更改...
git add .

:: 使用带时间戳的提交消息
for /f "tokens=2 delims==" %%I in ('wmic os get localdatetime /format:list') do set datetime=%%I
set commit_msg=Update ToyJoy: %datetime:~0,4%-%datetime:~4,2%-%datetime:~6,2% %datetime:~8,2%:%datetime:~10,2%

git commit -m "%commit_msg%"

:: 检查远程仓库
git remote get-url origin >nul 2>nul
if %ERRORLEVEL% neq 0 (
    echo [ToyJoy] 设置远程仓库地址...
    git remote add origin git@github.com:sunkejin0726/toyjoy-premium.git
)

echo [ToyJoy] 推送代码到 GitHub...
git branch -M main
git push -u origin main --force

if %ERRORLEVEL% neq 0 (
    echo.
    echo [提示] 推送失败。请确保您已配置 SSH Key 权限。
    echo.
) else (
    echo [成功] 代码已成功同步到 GitHub！
    echo [提示] 请等待 Vercel 自动部署完成。
)

pause
