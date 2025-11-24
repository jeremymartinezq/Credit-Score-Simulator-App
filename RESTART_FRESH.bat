@echo off
title Fresh Restart - Credit Score Simulator

echo.
echo ═══════════════════════════════════════════════════
echo    FRESH RESTART - CLEARING ALL CACHES
echo ═══════════════════════════════════════════════════
echo.

echo Step 1: Stopping all Node.js processes...
taskkill /F /IM node.exe >nul 2>&1
timeout /t 2 /nobreak >nul
echo ✓ Servers stopped
echo.

echo Step 2: Clearing Vite cache...
cd frontend
if exist "node_modules\.vite" (
    rmdir /s /q "node_modules\.vite"
    echo ✓ Vite cache cleared
) else (
    echo ✓ No Vite cache found
)
echo.

echo Step 3: Clearing dist folder...
if exist "dist" (
    rmdir /s /q "dist"
    echo ✓ Dist folder cleared
) else (
    echo ✓ No dist folder found
)
cd ..
echo.

echo ═══════════════════════════════════════════════════
echo    CACHE CLEARED!
echo ═══════════════════════════════════════════════════
echo.
echo NOW YOU MUST DO THIS IN BROWSER:
echo.
echo 1. Close ALL tabs with localhost:5173
echo 2. Press Ctrl+Shift+Delete
echo 3. Select "Cached images and files"
echo 4. Click "Clear data"
echo.
echo Then press any key to start servers...
pause >nul

echo.
echo Starting servers...
echo.

START "Backend Server" cmd /k "cd backend && python -m uvicorn main:app --reload --host 0.0.0.0 --port 8000"
timeout /t 3 /nobreak >nul

START "Frontend Server" cmd /k "cd frontend && npm run dev"

echo.
echo ═══════════════════════════════════════════════════
echo    SERVERS STARTING...
echo ═══════════════════════════════════════════════════
echo.
echo Wait 10 seconds, then:
echo   1. Open NEW browser tab
echo   2. Go to: http://localhost:5173
echo.
echo ✅ Should work now!
echo.
pause

