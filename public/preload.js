const { contextBridge, ipcRenderer } = require('electron');

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
  // Bill printing methods
  printBillSilent: (orderData) => ipcRenderer.invoke('print-bill-silent', orderData),
  printBill: () => ipcRenderer.invoke('print-bill'),
  checkPrinters: () => ipcRenderer.invoke('check-printers'),
  
  // System information
  platform: process.platform,
  isElectron: true,
  
  // Version information
  versions: {
    node: process.versions.node,
    chrome: process.versions.chrome,
    electron: process.versions.electron
  }
});

// For development/debugging
console.log('🔧 Preload script loaded');
console.log('📱 Platform:', process.platform);
console.log('⚡ Electron version:', process.versions.electron);