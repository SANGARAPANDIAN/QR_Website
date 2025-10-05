# QR Website Standalone Deployment Guide

## 🎯 Overview

This guide will help you convert your React-based QR Website into standalone `.exe` files that can be deployed to kiosk machines without requiring Node.js, npm, or any development environment.

## 🚀 Building Standalone Executables

### Quick Build (Recommended)

**Option 1: Using Batch File**
1. Open Command Prompt in the `QR_Website` folder
2. Run: `build-standalone.bat`
3. Wait for the build to complete

**Option 2: Using PowerShell**
1. Right-click in the `QR_Website` folder → "Open PowerShell window here"
2. Run: `.\build-standalone.ps1`
3. Wait for the build to complete

**Option 3: Manual Commands**
```cmd
npm install
npm run build
npm run electron-build-all
```

### Build Output

After successful build, you'll find in the `dist` folder:

- **`QR Billing Kiosk - Amenity Restaurant-Setup-1.0.0.exe`** 
  - Full installer with uninstaller
  - Creates Start Menu shortcuts
  - Recommended for permanent installations

- **`QR Billing Kiosk - Amenity Restaurant-Portable-1.0.0.exe`**
  - Portable executable
  - No installation required
  - Just copy and run
  - Recommended for kiosk deployment

## 📋 Deployment to Kiosk Machines

### Method 1: Portable Deployment (Recommended)

1. **Copy the portable executable**
   - Take `QR Billing Kiosk - Amenity Restaurant-Portable-1.0.0.exe`
   - Copy to each kiosk machine (e.g., `C:\QRKiosk\`)

2. **Create desktop shortcut**
   - Right-click the .exe file → "Create shortcut"
   - Move shortcut to Desktop
   - Rename to "QR Kiosk"

3. **Run the application**
   - Double-click to launch
   - No installation needed
   - Full React app with all functionality

### Method 2: Full Installation

1. **Run the installer**
   - Copy `QR Billing Kiosk - Amenity Restaurant-Setup-1.0.0.exe` to machine
   - Run as Administrator
   - Follow installation wizard

2. **Launch from Start Menu**
   - Find "QR Billing Kiosk" in Start Menu
   - Or use desktop shortcut if created during installation

## ⚙️ Kiosk Configuration

### Multiple Kiosk Setup

Since each kiosk needs a unique identifier, you have options:

**Option A: Configure in App (If supported)**
- Look for settings/configuration within the running app
- Set unique kiosk ID for each machine

**Option B: Environment Variables**
- Create a batch file for each kiosk:

```cmd
@echo off
set KIOSK_ID=KIOSK_001
set KIOSK_NAME=Main Counter
"QR Billing Kiosk - Amenity Restaurant-Portable-1.0.0.exe"
```

**Option C: Command Line Parameters**
- Modify your React app to accept command line parameters
- Launch with: `app.exe --kiosk-id=KIOSK_001 --location="Main Counter"`

### Kiosk Machine Assignments

1. **KIOSK_001** - Main Counter
2. **KIOSK_002** - Secondary Counter  
3. **KIOSK_003** - Food Court Entrance
4. **KIOSK_004** - Exit Counter
5. **KIOSK_005** - VIP Section
6. **KIOSK_006** - Staff Counter

## 🔧 Auto-Start Configuration

### Windows Startup (Optional)

To make the app start automatically with Windows:

1. **Create startup shortcut**
   - Press `Win + R`, type `shell:startup`, press Enter
   - Copy your app shortcut to this folder

2. **Or use Task Scheduler**
   - Open Task Scheduler
   - Create Basic Task
   - Set to run at startup
   - Point to your executable

## 🎛️ Fullscreen/Kiosk Mode

### If your React app supports fullscreen:
- Look for fullscreen button in the app
- Or use `F11` key to toggle fullscreen
- Some apps have dedicated kiosk mode settings

### For dedicated kiosk mode:
- Consider adding command line parameter: `--kiosk`
- Or environment variable: `KIOSK_MODE=true`

## 🔍 Testing

### Pre-deployment Checklist

- [ ] Build completes without errors
- [ ] Portable .exe runs on development machine
- [ ] QR codes generate correctly
- [ ] Network connectivity works
- [ ] React app functions normally
- [ ] Electron window behaves correctly

### On Each Kiosk Machine

- [ ] Copy portable .exe file
- [ ] Run without errors
- [ ] Configure unique kiosk identifier
- [ ] Test QR code generation
- [ ] Verify mobile app integration
- [ ] Check auto-refresh functionality

## 🚨 Troubleshooting

### Build Issues

**"npm not found"**
- Install Node.js from https://nodejs.org/
- Restart Command Prompt

**"Build failed"**
- Run `npm install` first
- Check for syntax errors in React code
- Ensure all dependencies are installed

**"Electron build failed"**
- Clear node_modules: `rmdir /s node_modules`
- Reinstall: `npm install`
- Try again

### Runtime Issues

**App won't start**
- Run as Administrator
- Check Windows Defender exclusions
- Verify .NET Framework is installed

**React app doesn't load**
- Check if build folder exists and contains files
- Verify electron.js points to correct build path
- Check browser console for errors (F12)

**Network/API issues**
- Verify internet connectivity
- Check Supabase configuration
- Ensure API endpoints are accessible

## 🎯 Production Deployment

### Final Steps

1. **Test thoroughly**
   - Build on clean machine
   - Test all functionality
   - Verify kiosk-specific features

2. **Prepare deployment package**
   - Copy portable .exe files
   - Create configuration scripts if needed
   - Prepare deployment documentation

3. **Deploy to all kiosks**
   - Install on each machine
   - Configure unique identifiers
   - Test complete workflow

4. **Documentation for staff**
   - How to launch the app
   - Basic troubleshooting
   - Contact information for support

## 📞 Support

### Common Issues Resolution

- **App crashes**: Check Windows Event Viewer for error details
- **QR codes not showing**: Verify network and API connectivity  
- **Performance issues**: Ensure adequate system resources
- **Configuration problems**: Reset app data and reconfigure

---

**Note**: This creates a completely standalone version of your React QR Website that runs without requiring Node.js, npm, or any development environment on the target machines.