# College Billing Kiosk - QR Website

A modern React-based billing kiosk system for college cafeterias with QR code integration and automatic bill printing.

## 🚀 Features

- **QR Code Display**: Static QR code for mobile app scanning
- **No Scroll Design**: Full-screen kiosk interface without scrolling
- **Automatic Bill Printing**: Prints all orders from the scanned user's account for the current day
- **Modern UI**: Beautiful gradient background with animations
- **Real-time Status**: Shows online status, time, and kiosk information
- **Multiple Order Support**: Prints each order as a separate bill
- **Professional Receipts**: Formatted bills with college branding

## 🛠️ Installation

1. **Navigate to the project directory:**
   ```bash
   cd "d:\Amenity\QR_website"
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

## 🖥️ Kiosk Setup

### Hardware Requirements
- Computer with web browser (Chrome/Edge recommended)
- Printer (for bill printing)
- Optional: QR code scanner (or use F2 key for demo)

### Software Setup
1. Run `npm run build` to create production build
2. Serve the `build` folder using a web server
3. Open in kiosk mode (full screen)
4. Connect printer for automatic bill printing

### Kiosk Mode (Windows)
```bash
# Start Chrome in kiosk mode
chrome.exe --kiosk --disable-web-security --allow-running-insecure-content http://localhost:3000
```

## 📱 Mobile App Integration

The QR code contains kiosk information that your mobile app should scan:

```json
{
  "type": "billing_kiosk",
  "kiosk_id": "KIOSK_1234567890",
  "timestamp": "2025-09-04T10:30:00.000Z",
  "action": "print_today_bills"
}
```

When users scan this QR from your mobile app:
1. App should send user credentials to kiosk
2. Kiosk fetches today's orders for that user
3. Kiosk automatically prints all bills

## 🖨️ Bill Printing

- **Format**: 80mm thermal printer compatible
- **Content**: Order details, items, prices, QR codes
- **Layout**: Professional receipt format
- **Multiple Orders**: Each order prints as separate bill
- **Automatic**: Prints 2 seconds after successful scan

## 🎨 Customization

### College Branding
Edit in `src/App.js`:
```javascript
// Update college name and logo
<h1>Your College Name</h1>
<p>Your Cafeteria Tagline</p>
```

### Colors and Styling
Edit in `src/App.css`:
```css
:root {
  --primary-color: #your-color;
  --background-gradient: your-gradient;
}
```

### Bill Template
Customize bill layout in the `BillReceipt` component in `src/App.js`

## 🔧 Configuration

### Database Connection
The system connects to your existing Supabase database:
- Uses the same credentials as your mobile app
- Fetches from `user_table` and `orders_table`
- No additional setup required

### Demo Mode
- Press **F2** to simulate QR scan with demo user
- Uses demo/demo123 credentials for testing
- Shows sample bill printing workflow

## 📊 System Requirements

### Browser Support
- Chrome 90+
- Edge 90+
- Firefox 88+
- Safari 14+

### Network
- Internet connection for database access
- Local network for kiosk operation

## 🚀 Deployment Options

### Option 1: Local Hosting
```bash
npm run build
npx serve -s build -l 3000
```

### Option 2: Static Hosting
Deploy `build` folder to:
- Netlify
- Vercel
- GitHub Pages
- Any static web host

### Option 3: Kiosk Computer
- Copy `build` folder to kiosk computer
- Use local web server (IIS, Apache, nginx)
- Start in kiosk mode

## 🔒 Security Features

- **Read-only access**: Only reads order data
- **Today's orders only**: Limits data exposure
- **User validation**: Verifies user exists before processing
- **Error handling**: Graceful failure handling

## 📈 Monitoring

The kiosk displays:
- **Online Status**: Network connectivity
- **Current Time**: Real-time clock
- **Version Info**: Software version
- **Scan Status**: Success/failure feedback

## 🎯 Usage Workflow

1. **Kiosk displays QR code** with college branding
2. **Student scans QR** from mobile app while logged in
3. **App sends credentials** to kiosk endpoint
4. **Kiosk fetches orders** for current day
5. **Bills print automatically** (one per order)
6. **Success confirmation** shown on screen
7. **Reset after 5 seconds** for next user

## 🆘 Troubleshooting

### Common Issues

**QR Code not scanning:**
- Ensure mobile app has camera permissions
- Check QR code is clearly visible
- Verify lighting conditions

**Bills not printing:**
- Check printer connection and paper
- Verify browser print permissions
- Test with F2 demo mode

**Database connection failed:**
- Check internet connection
- Verify Supabase credentials
- Check network firewall settings

### Demo Mode
Use F2 key to test the system with demo data without needing a mobile app scan.

## 📞 Support

For technical support or customization:
1. Check browser console for error messages
2. Verify database connectivity
3. Test with demo mode first
4. Check printer drivers and connectivity

## 🏫 Perfect for College Kiosks!

This system provides a professional, automated billing solution for college cafeterias, eliminating manual receipt requests and providing instant, professional bill printing for students.
