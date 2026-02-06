@echo off
setlocal

:: ==========================================
:: [ToyJoy] GitHub Upload Helper Script (toyjoy2)
:: ==========================================

:: Check if Git is installed
where git >nul 2>nul
if %ERRORLEVEL% neq 0 (
    echo [ERROR] Git was not found on your system.
    echo Please install Git (https://git-scm.com/downloads) then run this script again.
    pause
    exit /b
)

echo [ToyJoy] Initializing Git repository...
if not exist .git (
    git init
)

echo [ToyJoy] Adding files...
git add .

echo [ToyJoy] Committing changes...
git commit -m "Initial commit to toyjoy2 repository"

echo [ToyJoy] Configuring remote repository...
:: Update remote URL if origin already exists
git remote remove origin >nul 2>nul
git remote add origin git@github.com:sunkejin0726/toyjoy2.git

echo [ToyJoy] Pushing to GitHub (main branch)...
git branch -M main
git push -u origin main

if %ERRORLEVEL% neq 0 (
    echo.
    echo [TIP] Push failed. Please check:
    echo 1. Your SSH keys are added to GitHub.
    echo 2. The repository git@github.com:sunkejin0726/toyjoy2.git exists and you have access.
    echo.
) else (
    echo [SUCCESS] Project successfully uploaded to sunkejin0726/toyjoy2!
)

pause
