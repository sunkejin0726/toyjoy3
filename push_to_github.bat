@echo off
setlocal

:: ==========================================
:: [ToyJoy] GitHub Upload Helper Script
:: ==========================================

:: 检查 Git 是否安装
where git >nul 2>nul
if %ERRORLEVEL% neq 0 (
    echo [错误] 未在您的电脑上检测到 Git。
    echo 请先安装 Git (https://git-scm.com/downloads) 然后再运行此脚本。
    pause
    exit /b
)

echo [ToyJoy] 初始化 Git 仓库...
git init

echo [ToyJoy] 添加文件...
git add .

echo [ToyJoy] 提交更改...
git commit -m "Initial commit: ToyJoy Premium Toy Rental"

echo [ToyJoy] 设置远程仓库地址...
:: 如果远程地址已存在，则先删除
git remote remove origin >nul 2>nul
git remote add origin git@github.com:sunkejin0726/toyjoy-premium.git

echo [ToyJoy] 推送代码到 main 分支...
git branch -M main
git push -u origin main

if %ERRORLEVEL% neq 0 (
    echo.
    echo [提示] 推送失败。可能是 SSH 密钥未配置，请尝试以下操作：
    echo 1. 确保您已将 SSH Key 添加到 GitHub 账户。
    echo 2. 或者，您可以尝试使用 HTTPS 地址。
    echo.
) else (
    echo [成功] 项目已成功上传到 GitHub！
)

pause
