# Smart Credit Score Simulator - Windows PowerShell Startup Script

Write-Host "🚀 Smart Credit Score Simulator - Startup Script" -ForegroundColor Cyan
Write-Host "=================================================" -ForegroundColor Cyan
Write-Host ""

# Check if Docker is running
Write-Host "Checking Docker status..." -ForegroundColor Yellow
$dockerRunning = docker info 2>&1 | Out-Null
$dockerExitCode = $LASTEXITCODE

if ($dockerExitCode -eq 0) {
    Write-Host "✅ Docker is running!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Starting application with Docker Compose..." -ForegroundColor Yellow
    Write-Host ""
    
    # Start docker-compose
    docker-compose up --build
    
} else {
    Write-Host "❌ Docker is not running or not installed" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please either:" -ForegroundColor Yellow
    Write-Host "1. Start Docker Desktop, then run this script again" -ForegroundColor White
    Write-Host "2. Or follow the manual setup instructions in SETUP.md" -ForegroundColor White
    Write-Host ""
    
    # Ask if user wants to see setup instructions
    $response = Read-Host "Would you like to open the setup guide? (y/n)"
    if ($response -eq 'y' -or $response -eq 'Y') {
        Start-Process "SETUP.md"
    }
    
    exit 1
}

