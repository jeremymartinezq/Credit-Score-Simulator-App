@echo off
title Smart Credit Score Simulator - Startup
color 0A

echo.
echo ============================================================
echo    SMART CREDIT SCORE SIMULATOR - STARTUP SCRIPT
echo ============================================================
echo.

cd /d "%~dp0"

echo [1/2] Starting Backend Server (FastAPI)...
start "BACKEND SERVER - Port 8000" cmd /k "cd /d "%~dp0backend" && set SECRET_KEY=dev-secret-key-12345678 && echo. && echo ======================================== && echo    BACKEND SERVER STARTING... && echo    URL: http://127.0.0.1:8000 && echo    API Docs: http://127.0.0.1:8000/docs && echo ======================================== && echo. && python -m uvicorn main:app --reload --host 127.0.0.1 --port 8000"

timeout /t 3 /nobreak >nul

echo [2/2] Starting Frontend Server (React + Vite)...
start "FRONTEND SERVER - Port 5173" cmd /k "cd /d "%~dp0frontend" && echo. && echo ======================================== && echo    FRONTEND SERVER STARTING... && echo    URL: http://localhost:5173 && echo ======================================== && echo. && npm run dev"

timeout /t 2 /nobreak >nul

echo.
echo ============================================================
echo    SERVERS ARE STARTING!
echo ============================================================
echo.
echo Two windows have opened:
echo   - BACKEND SERVER (Port 8000)
echo   - FRONTEND SERVER (Port 5173)
echo.
echo Wait 10-15 seconds for servers to fully start, then:
echo.
echo   ^> Open your browser to: http://localhost:5173
echo.
echo ============================================================
echo.
echo Press any key to close this window (servers will keep running)...
pause >nul

