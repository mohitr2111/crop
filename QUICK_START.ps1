# Crop Disease Detector - Quick Start (No Checks)
# Ultra-fast one-click launcher

# Set console properties
$Host.UI.RawUI.WindowTitle = "Crop Disease Detector - Quick Start"
Write-Host "🚀 QUICK START - Crop Disease Detector" -ForegroundColor Green

# Get script directory
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $ScriptDir

# Start services immediately
Write-Host "Starting Backend..." -ForegroundColor Blue
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$ScriptDir\backend'; npm start"

Start-Sleep -Seconds 2
Write-Host "Starting ML Service..." -ForegroundColor Magenta  
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$ScriptDir\ml_service'; python simple_server.py"

Start-Sleep -Seconds 2
Write-Host "Starting Frontend..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$ScriptDir\frontend'; npm start"

Write-Host "Waiting for startup..." -ForegroundColor Yellow
Start-Sleep -Seconds 8

Write-Host "Opening application..." -ForegroundColor Cyan
Start-Process "http://localhost:3000"

Write-Host "✅ Done! Application should open shortly." -ForegroundColor Green
Start-Sleep -Seconds 2
