# MeetIntel — clean dev server start (Windows)
$projectRoot = Split-Path -Parent $PSScriptRoot
Set-Location $projectRoot

Write-Host "Stopping Node and freeing ports 3000-3002..."
taskkill /F /IM node.exe 2>$null | Out-Null

foreach ($port in 3000, 3001, 3002) {
  Get-NetTCPConnection -LocalPort $port -ErrorAction SilentlyContinue |
    Select-Object -ExpandProperty OwningProcess -Unique |
    ForEach-Object { taskkill /F /PID $_ 2>$null | Out-Null }
}

Start-Sleep -Seconds 2

if (Test-Path ".next") {
  Write-Host "Clearing .next cache..."
  Remove-Item -Recurse -Force ".next"
}

if (-not (Test-Path ".env.local")) {
  Write-Host "ERROR: .env.local missing. Run: copy .env.example .env.local"
  exit 1
}

Write-Host ""
Write-Host "Starting MeetIntel at http://localhost:3000"
Write-Host "  Sign up: http://localhost:3000/sign-up"
Write-Host "  Setup:   http://localhost:3000/env-setup"
Write-Host ""

npm run dev
