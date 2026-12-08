@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo ========================================================
echo   Antigravity Obsidian Frost - One-Click Installer
echo ========================================================
echo.
set "NODE_EXE=node"
where node >nul 2>nul
if errorlevel 1 (
  if exist "C:\Program Files\nodejs\node.exe" (
    set "NODE_EXE=C:\Program Files\nodejs\node.exe"
  ) else (
    echo [Error] Node.js not found. Please install Node.js LTS first.
    pause
    exit /b 1
  )
)
"%NODE_EXE%" scripts/build.mjs
if errorlevel 1 (
  echo [Error] Build failed.
  pause
  exit /b 1
)
echo.
"%NODE_EXE%" scripts/patcher.mjs install %*
echo.
pause
