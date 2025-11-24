@echo off
echo.
echo ============================================
echo    CLEARING VITE CACHE AND RESTARTING
echo ============================================
echo.

cd frontend

echo Clearing node_modules/.vite cache...
if exist "node_modules\.vite" (
    rmdir /s /q "node_modules\.vite"
    echo ✓ Vite cache cleared
) else (
    echo ✓ No cache to clear
)

echo.
echo Clearing dist folder...
if exist "dist" (
    rmdir /s /q "dist"
    echo ✓ Dist folder cleared
) else (
    echo ✓ No dist folder
)

echo.
echo ============================================
echo    CACHE CLEARED!
echo ============================================
echo.
echo Now:
echo   1. Close any running servers
echo   2. Run START_SERVERS.bat
echo   3. Hard refresh browser (Ctrl+Shift+R)
echo.
pause

