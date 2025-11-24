@echo off
title Stop Servers
color 0C

echo.
echo ============================================================
echo    STOPPING ALL SERVERS
echo ============================================================
echo.

echo Stopping Python (Backend) processes...
taskkill /F /FI "WINDOWTITLE eq BACKEND SERVER*" 2>nul
taskkill /F /IM python.exe /FI "IMAGENAME eq python.exe" 2>nul

echo Stopping Node (Frontend) processes...
taskkill /F /FI "WINDOWTITLE eq FRONTEND SERVER*" 2>nul
taskkill /F /IM node.exe /FI "IMAGENAME eq node.exe" 2>nul

echo.
echo ============================================================
echo    SERVERS STOPPED
echo ============================================================
echo.
timeout /t 3

