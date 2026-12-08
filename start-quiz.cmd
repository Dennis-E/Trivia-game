@echo off
cd /d "%~dp0"

where.exe npm >nul 2>&1
if errorlevel 1 (
  echo Node.js and npm are required. Install Node.js 24 and try again.
  pause
  exit /b 1
)

if not exist "node_modules\vite\bin\vite.js" (
  echo Dependencies are missing. Run npm ci in this folder and try again.
  pause
  exit /b 1
)

echo Starting Quizrunde. Keep this window open while playing.
call npm run dev -- --open
if errorlevel 1 (
  echo Quizrunde could not be started.
  pause
  exit /b 1
)
