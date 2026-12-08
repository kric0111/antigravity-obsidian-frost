@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo ========================================================
echo   Antigravity Obsidian Frost - One-Click Restore
echo ========================================================
echo.
set "NODE_EXE=node"
where node >nul 2>nul
if errorlevel 1 (
  if exist "C:\Program Files\nodejs\node.exe" (
    set "NODE_EXE=C:\Program Files\nodejs\node.exe"
  ) else (
    echo [Error] Node.js not found.
    pause
    exit /b 1
  )
)
"%NODE_EXE%" scripts/patcher.mjs restore %*
echo.
pause
