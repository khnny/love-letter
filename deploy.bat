@echo off
REM Run this after installing Git for Windows: https://git-scm.com/download/win

echo === Love Letter Site - GitHub Deploy ===
echo.

cd /d "%~dp0"

where git >nul 2>&1
if %ERRORLEVEL% neq 0 (
    echo Git is not installed. Download it from https://git-scm.com/download/win
    echo Then run this script again.
    pause
    exit /b 1
)

if not exist ".git" (
    git init -b main
    git add .
    git commit -m "Add love letter site with tulips and QR helper"
)

echo.
echo Next steps:
echo 1. Create a repo on GitHub (e.g. love-letter)
echo 2. Run these commands (replace YOUR_USERNAME and REPO_NAME):
echo.
echo    git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
echo    git push -u origin main
echo.
echo 3. On GitHub: Settings - Pages - Source: main branch, / (root)
echo 4. Open qr.html and paste: https://YOUR_USERNAME.github.io/REPO_NAME/
echo.
pause
