@echo off
echo Installing dependencies...
npm install framer-motion
if %ERRORLEVEL% EQU 0 (
    echo.
    echo Successfully installed framer-motion!
) else (
    echo.
    echo Error: npm command not found.
    echo Please make sure Node.js is installed and npm is in your PATH.
    echo You can download Node.js from https://nodejs.org/
    pause
)

