Write-Host "Installing dependencies..." -ForegroundColor Cyan

try {
    npm install framer-motion
    if ($LASTEXITCODE -eq 0) {
        Write-Host "`nSuccessfully installed framer-motion!" -ForegroundColor Green
    } else {
        Write-Host "`nError: npm command not found." -ForegroundColor Red
        Write-Host "Please make sure Node.js is installed and npm is in your PATH." -ForegroundColor Yellow
        Write-Host "You can download Node.js from https://nodejs.org/" -ForegroundColor Yellow
    }
} catch {
    Write-Host "`nError: npm command not found." -ForegroundColor Red
    Write-Host "Please make sure Node.js is installed and npm is in your PATH." -ForegroundColor Yellow
    Write-Host "You can download Node.js from https://nodejs.org/" -ForegroundColor Yellow
}

