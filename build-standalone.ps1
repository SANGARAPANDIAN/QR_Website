# QR Website Electron Build Script
Write-Host "🚀 Building QR Website Electron App for Distribution..." -ForegroundColor Green
Write-Host ""

# Check if we're in the right directory
if (-not (Test-Path "package.json")) {
    Write-Host "❌ package.json not found. Please run this script from the QR_Website directory." -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}

# Check if Node.js is installed
try {
    $nodeVersion = node --version 2>$null
    Write-Host "✅ Node.js is available: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Node.js is not installed or not in PATH" -ForegroundColor Red
    Write-Host "Please install Node.js from https://nodejs.org/" -ForegroundColor Yellow
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host ""

# Install/update dependencies
Write-Host "📦 Installing/updating dependencies..." -ForegroundColor Blue
try {
    npm install
    Write-Host "✅ Dependencies installed successfully" -ForegroundColor Green
} catch {
    Write-Host "❌ Failed to install dependencies" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host ""

# Build the React app
Write-Host "🔨 Building React application..." -ForegroundColor Blue
try {
    npm run build
    Write-Host "✅ React app built successfully" -ForegroundColor Green
} catch {
    Write-Host "❌ React build failed" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host ""

# Build Electron executables
Write-Host "📦 Creating Electron distributables..." -ForegroundColor Blue
try {
    npm run electron-build-all
    Write-Host "✅ Build completed successfully!" -ForegroundColor Green
} catch {
    Write-Host "❌ Electron build failed" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host ""
Write-Host "📁 Output files are in the 'dist' folder:" -ForegroundColor Yellow

if (Test-Path "dist") {
    Get-ChildItem "dist\*.exe" | ForEach-Object { Write-Host "   - $($_.Name)" -ForegroundColor Cyan }
} else {
    Write-Host "   No dist folder found" -ForegroundColor Red
}

Write-Host ""
Write-Host "🎯 Files created:" -ForegroundColor Yellow
Write-Host "   - QR Billing Kiosk - Amenity Restaurant-Setup-1.0.0.exe (Installer)" -ForegroundColor Cyan
Write-Host "   - QR Billing Kiosk - Amenity Restaurant-Portable-1.0.0.exe (Portable)" -ForegroundColor Cyan
Write-Host ""
Write-Host "💡 Usage:" -ForegroundColor Yellow
Write-Host "   • Portable version: Just copy and run on any Windows machine" -ForegroundColor White
Write-Host "   • Installer version: Run to install the app with Start Menu shortcut" -ForegroundColor White
Write-Host ""
Write-Host "🎉 Your QR Website is now ready for deployment to kiosk machines!" -ForegroundColor Green
Write-Host ""

Read-Host "Press Enter to exit"