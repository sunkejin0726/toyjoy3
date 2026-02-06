@echo off
setlocal

:: ==========================================
:: [ToyJoy] GitHub 同步脚本 (HTTPS 模式)
:: ==========================================

echo [ToyJoy] 正在检查文件更改...
git add .

:: 生成时间戳提交消息
for /f "tokens=2 delims==" %%I in ('wmic os get localdatetime /format:list') do set datetime=%%I
set commit_msg=Sync ToyJoy: %datetime:~0,4%-%datetime:~4,2%-%datetime:~6,2% %datetime:~8,2%:%datetime:~10,2%

git commit -m "%commit_msg%"

echo [ToyJoy] 正在配置远程仓库 (HTTPS)...
git remote set-url origin https://github.com/sunkejin0726/toyjoy3.git

echo [ToyJoy] 正在推送代码到 GitHub...
echo [提示] 如果弹出登录窗口，请登录您的 GitHub 账号。
git branch -M main
git push -u origin main --force

if %ERRORLEVEL% neq 0 (
    echo.
    echo [错误] 同步失败。
    echo 请检查您的网络连接，或者尝试手动运行 'git push' 查看具体原因。
    echo.
) else (
    echo.
    echo [成功] 代码已成功同步到 GitHub (toyjoy3)！
    echo [提示] Vercel 将在几分钟内自动同步更新。
    echo.
)

pause
