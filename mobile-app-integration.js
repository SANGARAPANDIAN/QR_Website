// QR Scanner Integration for Mobile App
// This file helps integrate the kiosk QR scanning with your existing mobile app

import { Camera } from 'expo-camera';
import { Alert } from 'react-native';

/**
 * QR Scanner Component for Mobile App
 * Detects kiosk QR codes and triggers bill printing
 */
export class KioskQRScanner {
  
  /**
   * Check if scanned QR is from a billing kiosk
   * @param {string} qrData - Raw QR code data
   * @returns {boolean} - True if it's a kiosk QR
   */
  static isKioskQR(qrData) {
    try {
      const data = JSON.parse(qrData);
      return data.type === 'billing_kiosk' && data.action === 'print_today_bills';
    } catch {
      return false;
    }
  }

  /**
   * Process kiosk QR scan and trigger bill printing
   * @param {string} qrData - Scanned QR code data
   * @param {object} userInfo - Current logged in user info
   * @returns {Promise} - Result of the operation
   */
  static async processKioskScan(qrData, userInfo) {
    try {
      const kioskInfo = JSON.parse(qrData);
      
      if (!this.isKioskQR(qrData)) {
        throw new Error('Invalid kiosk QR code');
      }

      // Prepare user data for kiosk
      const userData = {
        username: userInfo.username,
        user_id: userInfo.user_id,
        scan_timestamp: new Date().toISOString(),
        kiosk_id: kioskInfo.kiosk_id
      };

      // Send data to kiosk (this would be your implementation)
      // You could use WebSockets, HTTP, or local network communication
      const result = await this.sendToKiosk(userData, kioskInfo);
      
      return {
        success: true,
        message: 'Bills are being printed at the kiosk',
        kioskId: kioskInfo.kiosk_id
      };

    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  /**
   * Send user data to kiosk for bill printing
   * @param {object} userData - User information
   * @param {object} kioskInfo - Kiosk information from QR
   */
  static async sendToKiosk(userData, kioskInfo) {
    // Option 1: WebSocket communication (if kiosk supports it)
    // const ws = new WebSocket(`ws://kiosk-ip:3001/scan`);
    // ws.send(JSON.stringify(userData));

    // Option 2: HTTP POST to kiosk endpoint
    // const response = await fetch(`http://kiosk-ip:3000/api/scan`, {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(userData)
    // });

    // Option 3: Local storage approach (for demo)
    // Store scan data that kiosk can pick up
    const scanEvent = new CustomEvent('kioskScan', { 
      detail: userData 
    });
    
    if (typeof window !== 'undefined') {
      window.dispatchEvent(scanEvent);
    }

    return true;
  }
}

/**
 * React Native QR Scanner Screen Component
 * Add this to your existing mobile app
 */
export const QRScannerScreen = ({ navigation, user }) => {
  const [hasPermission, setHasPermission] = useState(null);
  const [scanned, setScanned] = useState(false);

  useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === 'granted');
    })();
  }, []);

  const handleBarCodeScanned = async ({ type, data }) => {
    setScanned(true);

    // Check if it's a kiosk QR code
    if (KioskQRScanner.isKioskQR(data)) {
      Alert.alert(
        'Billing Kiosk Detected',
        'Scan this QR to print your bills at the kiosk?',
        [
          { text: 'Cancel', style: 'cancel', onPress: () => setScanned(false) },
          { 
            text: 'Print Bills', 
            onPress: async () => {
              const result = await KioskQRScanner.processKioskScan(data, user);
              
              if (result.success) {
                Alert.alert('Success', result.message);
                navigation.goBack();
              } else {
                Alert.alert('Error', result.error);
                setScanned(false);
              }
            }
          }
        ]
      );
    } else {
      // Handle other QR codes (existing functionality)
      // ... your existing QR code handling
      setScanned(false);
    }
  };

  if (hasPermission === null) {
    return <Text>Requesting camera permission...</Text>;
  }
  
  if (hasPermission === false) {
    return <Text>No access to camera</Text>;
  }

  return (
    <View style={{ flex: 1 }}>
      <Camera
        onBarCodeScanned={scanned ? undefined : handleBarCodeScanned}
        style={{ flex: 1 }}
      />
      {scanned && (
        <Button title="Scan Again" onPress={() => setScanned(false)} />
      )}
    </View>
  );
};

/**
 * Integration Instructions:
 * 
 * 1. Add KioskQRScanner to your existing QR scanner component
 * 2. Check if scanned QR is a kiosk QR using isKioskQR()
 * 3. If it's a kiosk QR, call processKioskScan() with user info
 * 4. Show success message to user
 * 
 * Example usage in your existing QR scanner:
 * 
 * const handleQRScan = async (qrData) => {
 *   if (KioskQRScanner.isKioskQR(qrData)) {
 *     const result = await KioskQRScanner.processKioskScan(qrData, currentUser);
 *     // Handle result...
 *   } else {
 *     // Handle other QR codes...
 *   }
 * };
 */
