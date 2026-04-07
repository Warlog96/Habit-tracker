@echo off
echo =======================================================
echo          Starting Zenith Habit & Mood Tracker
echo =======================================================

echo.
echo [1/2] Starting Backend API Server (Port 5000)...
start "Zenith Backend Server" cmd /k "cd server && npm start"

echo [2/2] Starting Frontend Vite App (Port 5173)...
start "Zenith Frontend" cmd /k "cd client && npm run dev"

echo.
echo =======================================================
echo ✓ Services spawned in separate windows!
echo - Frontend running at: http://localhost:5173
echo - Backend API running at: http://localhost:5000
echo.
echo You can safely close this launcher window.
echo To shut down Zenith, simply close the two command prompt windows that opened.
echo =======================================================
pause
