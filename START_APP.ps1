# Crop Disease Detector - PowerShell Startup Script
# One-click application launcher

param(
    [switch]$SkipChecks = $false
)

# Set console properties
$Host.UI.RawUI.WindowTitle = "Crop Disease Detector - Startup"
Write-Host "========================================================" -ForegroundColor Green
Write-Host "    🌾 CROP DISEASE DETECTOR - STARTUP 🌾" -ForegroundColor Yellow
Write-Host "========================================================" -ForegroundColor Green
Write-Host ""

# Get script directory
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $ScriptDir

if (-not $SkipChecks) {
    # Check Python
    Write-Host "[1/3] Checking Python..." -ForegroundColor Cyan
    try {
        $pythonVersion = python --version 2>&1
        if ($LASTEXITCODE -eq 0) {
            Write-Host "✅ Python is available: $pythonVersion" -ForegroundColor Green
        } else {
            throw "Python not found"
        }
    } catch {
        Write-Host "❌ Python not found. Please install Python 3.8+" -ForegroundColor Red
        Read-Host "Press Enter to exit"
        exit 1
    }

    # Check Node.js
    Write-Host "[2/3] Checking Node.js..." -ForegroundColor Cyan
    try {
        $nodeVersion = node --version 2>&1
        if ($LASTEXITCODE -eq 0) {
            Write-Host "✅ Node.js is available: $nodeVersion" -ForegroundColor Green
        } else {
            throw "Node.js not found"
        }
    } catch {
        Write-Host "❌ Node.js not found. Please install Node.js" -ForegroundColor Red
        Read-Host "Press Enter to exit"
        exit 1
    }

    # Install dependencies
    Write-Host "[3/3] Installing dependencies..." -ForegroundColor Cyan
    
    # Backend dependencies
    Set-Location "$ScriptDir\backend_python"
    if (Test-Path "requirements.txt") {
        pip install -r requirements.txt --quiet
    }
    
    # Frontend dependencies
    Set-Location "$ScriptDir\frontend"
    if (-not (Test-Path "node_modules")) {
        Write-Host "Installing npm packages..." -ForegroundColor Yellow
        npm install --silent
    }
    
    Set-Location $ScriptDir
}

# Create uploads directory
$uploadsDir = "$ScriptDir\backend_python\uploads"
if (-not (Test-Path $uploadsDir)) {
    New-Item -ItemType Directory -Path $uploadsDir -Force | Out-Null
}

Write-Host ""
Write-Host "Starting Crop Disease Detector Application..." -ForegroundColor Yellow
Write-Host ""

# Function to start service in new window
function Start-Service {
    param(
        [string]$Name,
        [string]$Path,
        [string]$Command,
        [string]$Color = "White"
    )
    
    Write-Host "[Starting] $Name..." -ForegroundColor $Color
    
    $startInfo = New-Object System.Diagnostics.ProcessStartInfo
    $startInfo.FileName = "powershell.exe"
    $startInfo.Arguments = "-NoExit -Command `"cd '$Path'; $Command`""
    $startInfo.WindowStyle = [System.Diagnostics.ProcessWindowStyle]::Normal
    
    $process = [System.Diagnostics.Process]::Start($startInfo)
    return $process
}

# Start services
Start-Service -Name "Backend Service" -Path "$ScriptDir\backend" -Command "npm start" -Color "Blue" | Out-Null
Start-Sleep -Seconds 3

Start-Service -Name "ML Service" -Path "$ScriptDir\ml_service" -Command "python simple_server.py" -Color "Magenta" | Out-Null
Start-Sleep -Seconds 3

Start-Service -Name "Frontend" -Path "$ScriptDir\frontend" -Command "npm start" -Color "Green" | Out-Null

Write-Host ""
Write-Host "✅ All services are starting up!" -ForegroundColor Green
Write-Host ""
Write-Host "🌐 Frontend: http://localhost:3000" -ForegroundColor Cyan
Write-Host "🔧 Backend: http://localhost:5001" -ForegroundColor Cyan
Write-Host "🤖 ML Service: http://localhost:8000" -ForegroundColor Cyan
Write-Host ""

# Wait for services to start
Write-Host "🚀 Waiting for services to fully start..." -ForegroundColor Yellow
Start-Sleep -Seconds 8

# Open application
Write-Host "Opening application..." -ForegroundColor Green
Start-Process "http://localhost:3000"

Write-Host ""
Write-Host "========================================================" -ForegroundColor Green
Write-Host "                🎉 STARTUP COMPLETE! 🎉" -ForegroundColor Yellow
Write-Host "========================================================" -ForegroundColor Green
Write-Host ""
Write-Host "📊 Services:" -ForegroundColor White
Write-Host "    🤖 ML Service:      http://localhost:8000" -ForegroundColor Cyan
Write-Host "    🔧 Backend API:     http://localhost:5001" -ForegroundColor Cyan
Write-Host "    🌐 Frontend:        http://localhost:3000" -ForegroundColor Cyan
Write-Host "    📖 API Docs:        http://localhost:5001/docs" -ForegroundColor Cyan
Write-Host ""
Write-Host "🎯 Application: http://localhost:3000" -ForegroundColor Yellow
Write-Host ""
Write-Host "💡 Tips:" -ForegroundColor White
Write-Host "   • Close service windows to stop the application" -ForegroundColor Gray
Write-Host "   • Use Ctrl+C in service windows to stop individual services" -ForegroundColor Gray
Write-Host "   • Run with -SkipChecks to start faster (skips dependency checks)" -ForegroundColor Gray
Write-Host ""

# Keep script window open
Write-Host "Press any key to close this window..." -ForegroundColor Yellow
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
