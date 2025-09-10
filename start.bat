@echo off
title Crop Disease Detector
color 0A

echo ========================================================
echo    CROP DISEASE DETECTOR - MERN STACK
echo ========================================================

:: Check Node.js
node --version >nul 2>&1
if errorlevel 1 (
    echo [Error] Node.js not found. Please install Node.js
    pause
    exit /b 1
)

:: Check Python for ML Service
python --version >nul 2>&1
if errorlevel 1 (
    echo [Error] Python not found. Please install Python 3.8+
    pause
    exit /b 1
)

echo Installing dependencies...

:: Install backend dependencies
cd /d "%~dp0backend"
if not exist "node_modules" npm install >nul 2>&1

:: Install frontend dependencies
cd /d "%~dp0frontend"
if not exist "node_modules" npm install >nul 2>&1

:: Install ML service dependencies
cd /d "%~dp0ml_service"
pip install -r requirements.txt >nul 2>&1

:: Create uploads directory
cd /d "%~dp0"
if not exist "backend\uploads" mkdir "backend\uploads"

echo Starting services...

:: Start Node.js Backend
start "Backend (Node.js)" cmd /k "cd /d "%~dp0backend" && npm start"
timeout /t 3 /nobreak >nul

:: Start ML Service (Python)
start "ML Service (Python)" cmd /k "cd /d "%~dp0ml_service" && python simple_server.py"
timeout /t 3 /nobreak >nul

:: Start Frontend (React)
start "Frontend (React)" cmd /k "cd /d "%~dp0frontend" && npm start"

echo All services started! Opening application...
timeout /t 3 /nobreak >nul
start "" "http://localhost:3000"

echo Services Running:
echo ML Service:      http://localhost:8000
echo Backend API:     http://localhost:5001
echo Frontend:        http://localhost:3000
echo.
pause
