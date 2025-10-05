@echo off
echo 🚀 Building QR Website Electron App for Distribution...
echo.

REM Check if we're in the right directory
if not exist "package.json" (
    echo ❌ package.json not found. Please run this script from the QR_Website directory.
    pause
    exit /b 1
)

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo ✅ Node.js is available
echo.

REM Install/update dependencies
echo 📦 Installing/updating dependencies...
call npm install
if %errorlevel% neq 0 (
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
)

echo ✅ Dependencies installed successfully
echo.

REM Build the React app
echo 🔨 Building React application...
call npm run build
if %errorlevel% neq 0 (
    echo ❌ React build failed
    pause
    exit /b 1
)

echo ✅ React app built successfully
echo.

REM Build Electron executables
echo 📦 Creating Electron distributables...
call npm run electron-build-all
if %errorlevel% neq 0 (
    echo ❌ Electron build failed
    pause
    exit /b 1
)

echo.
echo ✅ Build completed successfully!
echo.
echo 📁 Output files are in the 'dist' folder:
dir dist\*.exe /b 2>nul
echo.
echo 🎯 Files created:
echo    - QR Billing Kiosk - Amenity Restaurant-Setup-1.0.0.exe (Installer)
echo    - QR Billing Kiosk - Amenity Restaurant-Portable-1.0.0.exe (Portable)
echo.
echo 💡 Usage:
echo    • Portable version: Just copy and run on any Windows machine
echo    • Installer version: Run to install the app with Start Menu shortcut
echo.
echo 🎉 Your QR Website is now ready for deployment to kiosk machines!
echo.

pause