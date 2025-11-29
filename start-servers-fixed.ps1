# Start Backend Server
Write-Host "Starting Backend Server..." -ForegroundColor Green
$backendJob = Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\backend'; `$env:SECRET_KEY='dev-secret-key-12345678'; python -m uvicorn main:app --reload --host 127.0.0.1 --port 8000" -PassThru -WindowStyle Normal

Start-Sleep -Seconds 3

# Start Frontend Server
Write-Host "Starting Frontend Server..." -ForegroundColor Green
$frontendJob = Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\frontend'; npm run dev" -PassThru -WindowStyle Normal

Write-Host "`n============================================================" -ForegroundColor Cyan
Write-Host "  SERVERS ARE STARTING!" -ForegroundColor Cyan
Write-Host "============================================================`n" -ForegroundColor Cyan
Write-Host "Two windows have opened:"
Write-Host "  - BACKEND SERVER (Port 8000)"
Write-Host "  - FRONTEND SERVER (Port 5173 or 5174)`n"
Write-Host "Wait 10-15 seconds for servers to fully start, then:"
Write-Host "  > Open your browser to: http://localhost:5173 (or 5174)`n" -ForegroundColor Yellow
Write-Host "============================================================" -ForegroundColor Cyan

