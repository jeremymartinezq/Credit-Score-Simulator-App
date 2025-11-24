@echo off
cd /d "%~dp0"
set SECRET_KEY=dev-secret-key-12345678
echo Starting Credit Score Simulator Backend...
echo Current directory: %CD%
python -m uvicorn main:app --reload --host 127.0.0.1 --port 8000
pause

