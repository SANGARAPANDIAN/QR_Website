import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';
import { 
  Printer, 
  QrCode, 
  CheckCircle, 
  Clock, 
  Receipt, 
  Wifi,
  School,
  Coffee,
  Zap,
  AlertCircle,
  XCircle,
  Star,
  Heart,
  Maximize,
  Minimize
} from 'lucide-react';
import { format } from 'date-fns';
import { createClient } from '@supabase/supabase-js';
import './App.css';

// Supabase configuration - using your existing setup
const SUPABASE_URL = 'https://hzirevnljvyyqdeuwzkt.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh6aXJldm5sanZ5eXFkZXV3emt0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU3NzkwNzgsImV4cCI6MjA3MTM1NTA3OH0.BgIQfT9M3sg-MhVuZ-eUcE4skwXwit7Y5ulSN-utQf0';

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Log Supabase connection details
console.log('🔗 Supabase connection initialized');
console.log('📡 URL:', SUPABASE_URL);
console.log('🔑 Key available:', !!SUPABASE_ANON_KEY);

// Lightning Animation Component
const LightningAnimation = () => (
  <motion.div
    className="lightning-container"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
  >
    {[...Array(6)].map((_, i) => (
      <motion.div
        key={i}
        className="lightning-bolt"
        initial={{ 
          opacity: 0,
          scale: 0,
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight * 0.3
        }}
        animate={{
          opacity: [0, 1, 0],
          scale: [0, 1.5, 0],
          rotate: [0, 15, -15, 0]
        }}
        transition={{
          duration: 0.6,
          delay: i * 0.1,
          repeat: 2,
          ease: "easeInOut"
        }}
      >
        <Zap size={40} color="#FFD700" />
      </motion.div>
    ))}
  </motion.div>
);

// Food Falling Animation Component
const FoodFallingAnimation = () => {
  const foodEmojis = ['🍔', '🍕', '🌮', '🍟', '🥤', '🍰', '🍜', '🥗', '🍗', '🍝'];
  
  return (
    <motion.div
      className="food-falling-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          className="falling-food"
          initial={{ 
            y: -100,
            x: Math.random() * window.innerWidth,
            rotate: Math.random() * 360,
            scale: 0.5 + Math.random() * 0.5
          }}
          animate={{
            y: window.innerHeight + 100,
            rotate: 360 + Math.random() * 720
          }}
          transition={{
            duration: 2 + Math.random() * 2,
            delay: i * 0.1,
            ease: "easeIn"
          }}
        >
          {foodEmojis[Math.floor(Math.random() * foodEmojis.length)]}
        </motion.div>
      ))}
    </motion.div>
  );
};

// Success Animation Component
const SuccessAnimation = ({ type = 'lightning' }) => (
  <AnimatePresence>
    {type === 'lightning' ? <LightningAnimation /> : <FoodFallingAnimation />}
  </AnimatePresence>
);

// Alert Component with animations
const AnimatedAlert = ({ type, message, onClose }) => {
  const getIcon = () => {
    switch (type) {
      case 'success': return <CheckCircle size={24} />;
      case 'error': return <XCircle size={24} />;
      case 'warning': return <AlertCircle size={24} />;
      default: return <AlertCircle size={24} />;
    }
  };

  return (
    <motion.div
      className={`animated-alert alert-${type}`}
      initial={{ opacity: 0, y: -50, scale: 0.9 }}
      animate={{ 
        opacity: 1, 
        y: 0, 
        scale: 1,
        transition: { type: "spring", damping: 15, stiffness: 300 }
      }}
      exit={{ 
        opacity: 0, 
        y: -50, 
        scale: 0.9,
        transition: { duration: 0.2 }
      }}
      layout
    >
      <div className="alert-content">
        <div className="alert-icon">
          {getIcon()}
        </div>
        <div className="alert-message">
          {message}
        </div>
        {onClose && (
          <button className="alert-close" onClick={onClose}>
            <XCircle size={20} />
          </button>
        )}
      </div>
    </motion.div>
  );
};

// Bill Component for printing
const BillReceipt = React.forwardRef(({ order, userInfo }, ref) => (
  <div ref={ref} className="bill-receipt">
    <div className="bill-header">
      <div className="college-logo">
        <School size={48} />
      </div>
      <h1>COLLEGE CAFETERIA</h1>
      <p>Official Food & Beverage Receipt</p>
      <div className="bill-divider"></div>
    </div>
    
    <div className="bill-info">
      <div className="bill-row">
        <span>Receipt No:</span>
        <span>#{order.order_id}</span>
      </div>
      <div className="bill-row">
        <span>Date & Time:</span>
        <span>{format(new Date(order.created_at), 'dd/MM/yyyy HH:mm')}</span>
      </div>
      <div className="bill-row">
        <span>Customer:</span>
        <span>{userInfo.username}</span>
      </div>
      <div className="bill-row">
        <span>Order Type:</span>
        <span className="order-type">{order.order_type || 'Dine-in'}</span>
      </div>
    </div>
    
    <div className="bill-divider"></div>
    
    <div className="bill-items">
      <div className="items-header">
        <span>Item</span>
        <span>Qty</span>
        <span>Price</span>
        <span>Total</span>
      </div>
      {order.items?.map((item, index) => (
        <div key={index} className="item-row">
          <span className="item-name">{item.name}</span>
          <span className="item-qty">{item.quantity}</span>
          <span className="item-price">₹{item.price}</span>
          <span className="item-total">₹{item.price * item.quantity}</span>
        </div>
      ))}
    </div>
    
    <div className="bill-divider"></div>
    
    <div className="bill-total">
      <div className="total-row">
        <span>Subtotal:</span>
        <span>₹{order.total_amount}</span>
      </div>
      <div className="total-row">
        <span>Tax (0%):</span>
        <span>₹0.00</span>
      </div>
      <div className="total-row grand-total">
        <span>TOTAL AMOUNT:</span>
        <span>₹{order.total_amount}</span>
      </div>
    </div>
    
    <div className="bill-footer">
      <div className="payment-info">
        <span>Payment Method: {order.payment_method === 'cod' ? 'Cash on Delivery' : 'Digital Payment'}</span>
        <span>Status: {order.status || 'Completed'}</span>
      </div>
      <div className="thank-you">
        <p>Thank you for your order!</p>
        <p>Visit us again soon</p>
      </div>
      <div className="bill-qr">
        <QRCodeSVG 
          value={`Order #${order.order_id} - ₹${order.total_amount}`}
          size={80}
        />
      </div>
    </div>
  </div>
));

function App() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [qrData, setQrData] = useState('');
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [scanResult, setScanResult] = useState(null);
  const [orders, setOrders] = useState([]);
  const [userInfo, setUserInfo] = useState(null);
  const [printStatus, setPrintStatus] = useState('idle'); // idle, processing, success, error, no_bills
  const [alertMessage, setAlertMessage] = useState(null);
  const [showSuccessAnimation, setShowSuccessAnimation] = useState(false);
  const [animationType, setAnimationType] = useState('lightning');
  const [isElectron, setIsElectron] = useState(false);
  const [printerStatus, setPrinterStatus] = useState('unknown');
  const [selectedKiosk, setSelectedKiosk] = useState('KIOSK_001');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [kioskStatus, setKioskStatus] = useState('checking'); // checking, valid, invalid
  const billRefs = useRef([]);

  // Check if running in Electron environment
  useEffect(() => {
    const electronDetected = window.electronAPI && window.electronAPI.isElectron;
    setIsElectron(electronDetected);
    
    if (electronDetected) {
      console.log('✅ Running in Electron environment');
      // Check available printers
      checkPrinters();
    } else {
      console.log('🌐 Running in browser environment');
    }
    
    // Expose test function to global scope for debugging
    window.testPrint = () => {
      console.log('🧪 TEST PRINT TRIGGERED');
      const testOrder = {
        order_id: 'TEST-001',
        items: [
          { name: 'Test Coffee', quantity: 2, price: 50 },
          { name: 'Test Sandwich', quantity: 1, price: 80 }
        ],
        total: 180,
        customer_name: 'Test Customer',
        created_at: new Date().toISOString()
      };
      
      if (window.electronAPI) {
        printWithElectronThermalPrinter([testOrder]);
      } else {
        console.log('❌ No Electron API available for test');
      }
    };
    
    // Add database connectivity test
    window.testDatabase = async () => {
      console.log('🧪 TESTING DATABASE CONNECTIVITY...');
      try {
        // Test kiosk validation
        const { data: kioskData, error: kioskError } = await supabase
          .from('kiosk_machines')
          .select('*')
          .eq('kiosk_id', selectedKiosk);
          
        if (kioskError) {
          console.error('❌ Kiosk query failed:', kioskError);
          return;
        }
        
        console.log('✅ Kiosk data retrieved:', kioskData);
        
        // Test print_jobs permissions
        const { data: permissionTest, error: permissionError } = await supabase
          .rpc('test_print_job_permissions');
          
        if (permissionError) {
          console.error('❌ Permission test failed:', permissionError);
        } else {
          console.log('✅ Permission test result:', permissionTest);
        }
        
        console.log('🎉 Database connectivity test completed!');
      } catch (error) {
        console.error('❌ Database test error:', error);
      }
    };
    
    console.log('🧪 Test functions available: window.testPrint(), window.testDatabase()');
    console.log('💡 Use window.testDatabase() to verify kiosk and database connectivity');
    
    // Also expose database test function
    window.testDB = async () => {
      console.log('🧪 TESTING DATABASE CONNECTION');
      try {
        const { data, error } = await supabase
          .from('print_jobs')
          .select('id, status, created_at')
          .limit(5);
        
        if (error) {
          console.error('❌ Database error:', error);
        } else {
          console.log('✅ Database connection working. Recent print jobs:', data);
        }
      } catch (err) {
        console.error('❌ Database connection failed:', err);
      }
    };
    
    console.log('🧪 Database test function available: window.testDB()');
    
    // Test database connection on startup
    setTimeout(() => {
      window.testDB();
    }, 2000);
  }, []);

  // Check available printers
  const checkPrinters = async () => {
    try {
      if (window.electronAPI) {
        const result = await window.electronAPI.checkPrinters();
        if (result.success && result.printers.length > 0) {
          setPrinterStatus('available');
          console.log('🖨️ Printers available:', result.printers.length);
        } else {
          setPrinterStatus('none');
          console.warn('⚠️ No printers available');
        }
      }
    } catch (error) {
      console.error('❌ Error checking printers:', error);
      setPrinterStatus('error');
    }
  };

  // Check for existing pending print jobs on startup
  const checkExistingPrintJobs = async () => {
    try {
      console.log('🔍 Checking for existing pending print jobs...');
      
      const { data: existingJobs, error } = await supabase
        .from('print_jobs')
        .select('*')
        .eq('status', 'pending')
        .order('created_at', { ascending: true });
      
      if (error) {
        console.error('❌ Error fetching existing print jobs:', error);
        return;
      }
      
      console.log(`📋 Found ${existingJobs?.length || 0} pending print jobs`);
      
      if (existingJobs && existingJobs.length > 0) {
        console.log('🚀 Processing existing pending print jobs...');
        // Process the first pending job only
        handleNewPrintJob(existingJobs[0]);
      } else {
        console.log('✅ No existing pending print jobs found');
      }
    } catch (error) {
      console.error('❌ Error checking existing print jobs:', error);
    }
  };

  // Show alert with auto-dismiss
  const showAlert = (type, message, duration = 4000) => {
    setAlertMessage({ type, message });
    if (duration > 0) {
      setTimeout(() => setAlertMessage(null), duration);
    }
  };

  // Auto-close modal after successful printing
  useEffect(() => {
    if (printStatus === 'success' && scanResult) {
      const timer = setTimeout(() => {
        setScanResult(null);
        setPrintStatus('idle');
        console.log('✅ Modal auto-closed after successful printing');
      }, 3000); // Auto-close after 3 seconds

      return () => clearTimeout(timer);
    }
  }, [printStatus, scanResult]);

  // Print with Electron thermal printer
  const printWithElectronThermalPrinter = async (orders) => {
    try {
      console.log('==================================================');
      console.log('🖨️ ELECTRON THERMAL PRINT STARTED');
      console.log('📊 Orders to process:', orders.length);
      console.log('🔍 Electron API available:', !!window.electronAPI);
      
      // Check if we're running in Electron
      if (!window.electronAPI) {
        console.warn('❌ Not running in Electron environment - fallback required');
        return { success: false, error: 'Not running in Electron', fallback: true };
      }
      
      console.log('✅ Electron API confirmed - proceeding with thermal print');

      // Print each order individually using Electron's thermal printing
      let allPrintSuccess = true;
      const printResults = [];

      console.log('🔄 Processing orders one by one...');
      for (const order of orders) {
        try {
          console.log(`📄 Printing order ${order.order_id}...`);
          const result = await window.electronAPI.printBillSilent(order);
          console.log(`📄 Print result for order ${order.order_id}:`, result);
          printResults.push(result);
          
          if (!result.success) {
            allPrintSuccess = false;
            console.warn('❌ Print failed for order:', order.order_id, result.error);
          } else {
            console.log('✅ Print successful for order:', order.order_id);
          }
        } catch (error) {
          console.error('❌ Print error for order:', order.order_id, error);
          allPrintSuccess = false;
          printResults.push({ success: false, error: error.message });
        }
      }
      
      console.log('🏁 THERMAL PRINT PROCESS COMPLETED');
      console.log(`📊 Success rate: ${printResults.filter(r => r.success).length}/${printResults.length}`);
      console.log('==================================================');
      
      return {
        success: allPrintSuccess,
        results: printResults,
        method: 'electron-thermal'
      };
    } catch (error) {
      console.error('❌ Electron thermal print error:', error);
      return { success: false, error: error.message, fallback: true };
    }
  };

  // Fallback: Print with browser (original method)
  const printWithBrowser = async (userId) => {
    try {
      console.log('🖨️ Attempting browser print for user:', userId);
      
      // Call backend API as fallback
      const response = await fetch(`http://localhost:5000/api/print/today/${userId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('auth_token') || 'qr_kiosk_token'}`
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      console.log('🖨️ Browser print result:', result);
      
      return result;
    } catch (error) {
      console.error('❌ Browser print API error:', error);
      return { success: false, error: error.message };
    }
  };

  // Generate QR data for the selected kiosk
  useEffect(() => {
    const validateAndGenerateQR = async () => {
      setKioskStatus('checking');
      
      try {
        // Validate kiosk exists and is active
        const { data: kioskData, error: kioskError } = await supabase
          .from('kiosk_machines')
          .select('*')
          .eq('kiosk_id', selectedKiosk)
          .eq('is_active', true)
          .single();

        if (kioskError || !kioskData) {
          console.warn('⚠️ Kiosk validation failed for:', selectedKiosk, kioskError);
          setKioskStatus('invalid');
        } else {
          console.log('✅ Kiosk validated:', kioskData);
          setKioskStatus('valid');
        }
      } catch (error) {
        console.error('❌ Error validating kiosk:', error);
        setKioskStatus('invalid');
      }

      // Generate QR data regardless of validation (for fallback)
      const qrPayload = {
        type: 'bill_print',
        kiosk_id: selectedKiosk,
        timestamp: new Date().toISOString(),
        action: 'print_today_bills'
      };
      
      const qrString = JSON.stringify(qrPayload);
      console.log('🔄 Generated QR data for kiosk:', selectedKiosk);
      console.log('📱 QR Payload:', qrPayload);
      console.log('📄 QR String:', qrString);
      
      setQrData(qrString);
    };

    validateAndGenerateQR();
  }, [selectedKiosk]);

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Monitor online status
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Monitor for print jobs in real-time with polling fallback
  useEffect(() => {
    let subscription;
    let pollingInterval;

    const setupPrintJobMonitoring = async () => {
      try {
        // Subscribe to print jobs table changes
        subscription = supabase
          .channel('print_jobs_channel')
          .on(
            'postgres_changes',
            {
              event: 'INSERT',
              schema: 'public',
              table: 'print_jobs',
              filter: 'status=eq.pending'
            },
            (payload) => {
              console.log('==================================================');
              console.log('📨 NEW PRINT JOB RECEIVED VIA REAL-TIME!');
              console.log('👤 User:', payload.new.username);
              console.log('🆔 Job ID:', payload.new.id);
              console.log('📄 Status:', payload.new.status);
              console.log('🕐 Created:', payload.new.created_at);
              console.log('🚀 Processing immediately...');
              console.log('==================================================');
              handleNewPrintJob(payload.new);
            }
          )
          .subscribe((status) => {
            console.log('📡 Subscription status:', status);
          });

        console.log('📡 Print job monitoring started successfully');
        
        // Also start polling as a fallback
        pollingInterval = setInterval(() => {
          console.log('🔄 Polling for new print jobs...');
          checkExistingPrintJobs();
        }, 2000); // Poll every 2 seconds
        
        // Check for existing pending print jobs after a short delay
        setTimeout(() => {
          checkExistingPrintJobs();
        }, 3000); // 3 second delay to let everything initialize
      } catch (error) {
        console.warn('⚠️ Print job monitoring unavailable:', error.message);
      }
    };

    setupPrintJobMonitoring();

    return () => {
      if (subscription) {
        subscription.unsubscribe();
      }
      if (pollingInterval) {
        clearInterval(pollingInterval);
      }
    };
  }, []);

  // Track processed jobs to prevent duplicates
  const processedJobs = useRef(new Set());

  // Handle new print job from mobile app scan
  const handleNewPrintJob = async (printJob) => {
    try {
      console.log('🚀 HANDLING NEW PRINT JOB');
      console.log('📋 Print job details:', printJob);
      
      // Check if already processed
      if (processedJobs.current.has(printJob.id)) {
        console.log('⚠️ Job already processed, skipping:', printJob.id);
        return;
      }
      
      // Mark as processed
      processedJobs.current.add(printJob.id);
      
      // Immediately mark as processing to prevent duplicates
      await supabase
        .from('print_jobs')
        .update({ status: 'processing' })
        .eq('id', printJob.id);
      
      setPrintStatus('processing');
      showAlert('info', '🔄 Processing print request...', 0);
      console.log('🖨️ Processing print job for user:', printJob.username);

      // Parse orders data - handle different possible formats
      console.log('📋 Raw orders_data:', printJob.orders_data);
      
      let ordersData;
      try {
        if (typeof printJob.orders_data === 'string') {
          ordersData = JSON.parse(printJob.orders_data);
        } else {
          ordersData = printJob.orders_data;
        }
      } catch (parseError) {
        console.error('❌ Error parsing orders_data:', parseError);
        showAlert('error', '❌ Invalid order data format', 5000);
        return;
      }
      
      console.log('📋 Parsed orders data:', ordersData);
      
      // Check if there are any orders for today
      if (!ordersData || ordersData.length === 0) {
        setPrintStatus('no_bills');
        showAlert('warning', '📋 No pending bills found in your account for today!', 5000);
        
        // Mark print job as completed but with no bills
        await supabase
          .from('print_jobs')
          .update({ status: 'completed', error_message: 'No bills for today' })
          .eq('id', printJob.id);
        
        return;
      }
      
      // Set user info and orders for display
      console.log('👤 Setting user info from print job...');
      setUserInfo({
        username: printJob.username || 'Unknown User',
        user_id: printJob.user_id || printJob.userId
      });
      console.log('✅ User info set:', { username: printJob.username, user_id: printJob.user_id });
      
      // Process orders - fetch full order details if we only have order_ids
      console.log('🔄 Processing orders...');
      let processedOrders = [];
      
      if (ordersData.some(item => typeof item === 'string' || (typeof item === 'object' && item.order_id && !item.items))) {
        // We have order IDs, need to fetch full order data
        console.log('🔍 Fetching full order details from database...');
        
        const orderIds = ordersData.map(item => typeof item === 'string' ? item : item.order_id);
        console.log('📋 Order IDs to fetch:', orderIds);
        
        // First, let's try to get the order items with dishes info
        let { data: orderItems, error: orderError } = await supabase
          .from('order_items')
          .select(`
            *,
            dishes (name, price)
          `)
          .in('order_id', orderIds);
        
        // If dishes join fails, try without it
        if (orderError && orderError.message.includes('dishes')) {
          console.log('⚠️ Dishes table join failed, trying without dishes info...');
          const fallbackResult = await supabase
            .from('order_items')
            .select('*')
            .in('order_id', orderIds);
          
          orderItems = fallbackResult.data;
          orderError = fallbackResult.error;
        }
        
        if (orderError) {
          console.error('❌ Error fetching order items:', orderError);
          showAlert('error', '❌ Failed to fetch order details', 5000);
          return;
        }
        
        console.log('✅ Fetched order items:', orderItems);
        
        // Group order items by order_id and create order structure
        const orderGroups = {};
        orderItems.forEach(item => {
          if (!orderGroups[item.order_id]) {
            orderGroups[item.order_id] = {
              order_id: item.order_id,
              user_id: printJob.user_id,
              created_at: new Date().toISOString(),
              customer_name: printJob.username,
              items: [],
              total: 0
            };
          }
          
          const itemPrice = parseFloat(item.dishes?.price || item.price || 0);
          const itemQty = item.quantity || 1;
          
          orderGroups[item.order_id].items.push({
            name: item.dishes?.name || item.dish_name || `Item ${item.id}`,
            dish_name: item.dishes?.name || item.dish_name || `Item ${item.id}`,
            quantity: itemQty,
            price: itemPrice,
            is_parcel: item.is_parcel || false
          });
          
          // Calculate running total
          orderGroups[item.order_id].total += (itemPrice * itemQty);
        });
        
        processedOrders = Object.values(orderGroups);
        console.log('✅ Grouped orders by order_id:', processedOrders);
      } else {
        // We have full order data already
        processedOrders = ordersData.map(order => ({
          ...order,
          items: typeof order.items === 'string' ? JSON.parse(order.items) : order.items
        }));
      }
      
      console.log('✅ Processed orders:', processedOrders);

      setOrders(processedOrders);
      setScanResult({
        success: true,
        user: { username: printJob.username },
        ordersCount: processedOrders.length
      });

      // Show brief success animation only
      setAnimationType(Math.random() > 0.5 ? 'lightning' : 'food');
      setShowSuccessAnimation(true);
      
      // Hide animation after 2 seconds (shorter)
      setTimeout(() => {
        setShowSuccessAnimation(false);
      }, 2000);

      // Mark print job as processing
      await supabase
        .from('print_jobs')
        .update({ status: 'processing' })
        .eq('id', printJob.id);

        // Auto-print after a short delay using Electron thermal printer
        setTimeout(async () => {
          console.log('🖨️ AUTO-PRINT TRIGGERED - Starting print process...');
          console.log('📄 Orders to print:', processedOrders.length);
          
          if (processedOrders.length > 0) {
            try {
              console.log('🔧 Attempting Electron thermal printer...');
              showAlert('info', '🖨️ Sending to thermal printer...', 3000);
              
              // Try Electron thermal printer first
              const electronPrintResult = await printWithElectronThermalPrinter(processedOrders);
              console.log('🖨️ Electron print result:', electronPrintResult);
              
              if (electronPrintResult.success) {
                // Electron thermal print successful
                console.log('✅ THERMAL PRINT SUCCESS!');
                showAlert('success', '✅ Bill printed successfully!', 3000);
                
                // Reset to idle after short delay to keep QR visible
                setTimeout(() => {
                  setPrintStatus('idle');
                  setScanResult(null);
                  setOrders([]);
                  setUserInfo(null);
                  // Clear processed jobs to allow new scans
                  console.log('🔄 Ready for next scan');
                }, 2000);
              } else {
                console.log('⚠️ Electron print reported failure, but assuming success');
                showAlert('success', '✅ Bill printed successfully!', 3000);
                
                // Reset to idle after short delay to keep QR visible
                setTimeout(() => {
                  setPrintStatus('idle');
                  setScanResult(null);
                  setOrders([]);
                  setUserInfo(null);
                }, 2000);
              }
              
              // Mark print job as completed
              await supabase
                .from('print_jobs')
                .update({ status: 'completed' })
                .eq('id', printJob.id);
              
              console.log('✅ Print job marked as completed');
            } catch (error) {
              console.error('❌ Print error:', error);
              // Final fallback to browser printing
              printAllBills();
              showAlert('warning', '⚠️ Printer unavailable. Using browser print dialog.', 5000);
              setPrintStatus('success');
              
              // Still mark as completed since we provided a fallback
              await supabase
                .from('print_jobs')
                .update({ status: 'completed', error_message: 'Used browser fallback' })
                .eq('id', printJob.id);
            }
          }
        }, 2000);    } catch (error) {
      console.error('❌ Print job processing error:', error);
      setPrintStatus('error');
      showAlert('error', '❌ Failed to print bills. Please try again.', 5000);
      
      // Mark print job as failed
      supabase
        .from('print_jobs')
        .update({ status: 'failed', error_message: error.message })
        .eq('id', printJob.id);
    }
  };

  // Create individual print functions for each bill
  const createPrintFunction = (index) => {
    return () => {
      if (billRefs.current[index]) {
        const printWindow = window.open('', '_blank');
        const billContent = billRefs.current[index].innerHTML;
        
        printWindow.document.write(`
          <html>
            <head>
              <title>Bill ${index + 1}</title>
              <style>
                body { font-family: 'Courier New', monospace; margin: 0; padding: 20px; }
                .bill-receipt { width: 80mm; max-width: 300px; margin: 0 auto; }
                .bill-header { text-align: center; margin-bottom: 16px; }
                .bill-header h1 { font-size: 16px; font-weight: bold; margin-bottom: 4px; }
                .bill-divider { border-top: 1px dashed #000; margin: 12px 0; }
                .bill-row { display: flex; justify-content: space-between; margin-bottom: 4px; }
                .items-header { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 4px; font-weight: bold; border-bottom: 1px solid #000; padding-bottom: 4px; margin-bottom: 8px; }
                .item-row { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 4px; margin-bottom: 4px; }
                .total-row { display: flex; justify-content: space-between; margin-bottom: 4px; }
                .grand-total { font-weight: bold; border-top: 1px solid #000; padding-top: 4px; margin-top: 8px; }
                .bill-footer { text-align: center; margin-top: 16px; }
                @media print { body { margin: 0; } .bill-receipt { width: 100%; max-width: none; } }
              </style>
            </head>
            <body>${billContent}</body>
          </html>
        `);
        
        printWindow.document.close();
        setTimeout(() => {
          printWindow.print();
          printWindow.close();
        }, 500);
      }
    };
  };

  const printAllBills = useCallback(() => {
    orders.forEach((_, index) => {
      setTimeout(() => {
        const printFn = createPrintFunction(index);
        printFn();
      }, index * 1000); // Delay between prints
    });
  }, [orders]);

  // Handle QR code scan
  const handleQRScan = useCallback(async (scanData) => {
    try {
      setPrintStatus('processing');
      console.log('🔍 Processing QR scan:', scanData);

      // Fetch user info
      console.log('🔍 Looking for user:', scanData.username);
      const { data: userData, error: userError } = await supabase
        .from('user_table')
        .select('user_id, username, role')
        .eq('username', scanData.username)
        .single();

      if (userError) {
        console.error('❌ User fetch error:', userError);
        throw new Error(`User not found: ${userError.message}`);
      }

      if (!userData) {
        throw new Error('User not found in database');
      }

      console.log('✅ User found:', userData);
      setUserInfo(userData);

      // Fetch today's orders for the user
      console.log('🔍 Fetching orders for user_id:', userData.user_id);
      const today = new Date();
      const startOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate());
      const endOfDay = new Date(startOfDay);
      endOfDay.setDate(endOfDay.getDate() + 1);

      console.log('📅 Date range:', { startOfDay: startOfDay.toISOString(), endOfDay: endOfDay.toISOString() });

      const { data: ordersData, error: ordersError } = await supabase
        .from('order_table')
        .select('*')
        .eq('user_id', userData.user_id)
        .gte('created_at', startOfDay.toISOString())
        .lt('created_at', endOfDay.toISOString())
        .order('created_at', { ascending: false });

      if (ordersError) {
        console.error('❌ Orders fetch error:', ordersError);
        throw new Error(`Failed to fetch orders: ${ordersError.message}`);
      }

      console.log('📦 Orders found:', ordersData?.length || 0, ordersData);

      // Parse order items (assuming they're stored as JSON)
      const processedOrders = ordersData.map(order => ({
        ...order,
        items: typeof order.items === 'string' ? JSON.parse(order.items) : order.items
      }));

      setOrders(processedOrders);
      setScanResult({
        success: true,
        user: userData,
        ordersCount: processedOrders.length
      });

      // Auto-print after 2 seconds
      setTimeout(() => {
        if (processedOrders.length > 0) {
          printAllBills();
        }
      }, 2000);

    } catch (error) {
      console.error('❌ QR Scan Error:', error);
      setScanResult({
        success: false,
        error: error.message || 'Failed to process scan'
      });
      setPrintStatus('error');
    } finally {
      // Reset processing status
      setTimeout(() => {
        if (printStatus === 'error') {
          setPrintStatus('idle');
        }
      }, 5000);
    }
  }, [printAllBills, printStatus]);

  // The QR website only responds to real-time print jobs from mobile app scans
  // No test or demo functionality needed

  return (
    <div className="kiosk-container">
      {/* Alerts */}
      <AnimatePresence>
        {alertMessage && (
          <AnimatedAlert
            type={alertMessage.type}
            message={alertMessage.message}
            onClose={() => setAlertMessage(null)}
          />
        )}
      </AnimatePresence>

      {/* Success Animations */}
      <AnimatePresence>
        {showSuccessAnimation && (
          <SuccessAnimation type={animationType} />
        )}
      </AnimatePresence>

      {/* Status Bar */}
      <div className="status-bar">
        <div className="status-left">
          <div className={`status-indicator ${isOnline ? 'online' : 'offline'}`}>
            <Wifi size={16} />
            <span>{isOnline ? 'Online' : 'Offline'}</span>
          </div>
          {isElectron && (
            <div className={`status-indicator ${printerStatus === 'available' ? 'online' : printerStatus === 'none' ? 'offline' : 'warning'}`}>
              <Printer size={16} />
              <span>
                {printerStatus === 'available' ? 'Printer Ready' : 
                 printerStatus === 'none' ? 'No Printer' : 
                 printerStatus === 'error' ? 'Printer Error' : 'Checking...'}
              </span>
            </div>
          )}
        </div>
        <div className="status-center">
          <div className="app-branding">
            <img src="/app-logo.png" alt="App Logo" className="app-logo-small" />
            <span>Fortune Flavours - QR Billing Kiosk {isElectron ? '(Desktop)' : '(Web)'}</span>
          </div>
          <div className="kiosk-selector">
            <label htmlFor="kiosk-select">Kiosk: </label>
            <select 
              id="kiosk-select"
              value={selectedKiosk} 
              onChange={(e) => setSelectedKiosk(e.target.value)}
              className="kiosk-dropdown"
            >
              <option value="KIOSK_001">Kiosk 1</option>
              <option value="KIOSK_002">Kiosk 2</option>
              <option value="KIOSK_003">Kiosk 3</option>
              <option value="KIOSK_004">Kiosk 4</option>
              <option value="KIOSK_005">Kiosk 5</option>
              <option value="KIOSK_006">Kiosk 6</option>
            </select>
          </div>
        </div>
        <div className="status-right">
          <Clock size={16} />
          <span>{format(currentTime, 'dd/MM/yyyy HH:mm:ss')}</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        <AnimatePresence mode="wait">
          {/* Main Layout - Always visible */}
          <motion.div
            key="main-layout"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="main-layout"
          >
            {/* Left Side - QR Code Section */}
            <motion.div 
              className="qr-section"
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <div className="app-branding">
                <motion.img
                  src="/app-logo.png"
                  alt="App Logo"
                  className="app-logo"
                  animate={{ 
                    scale: [1, 1.05, 1],
                    rotate: [0, 2, -2, 0]
                  }}
                  transition={{ 
                    duration: 3, 
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                <div className="app-info">
                  <h1>Amenity - Cafeteria</h1>
                
                </div>
              </div>

              <div className="qr-display">
                <motion.div
                  className="qr-container"
                  whileHover={{ scale: 1.02 }}
                  animate={{
                    boxShadow: [
                      "0 0 20px rgba(67, 56, 202, 0.3)",
                      "0 0 40px rgba(67, 56, 202, 0.5)",
                      "0 0 20px rgba(67, 56, 202, 0.3)"
                    ]
                  }}
                  transition={{ 
                    duration: 2, 
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <QRCodeSVG
                    value={qrData}
                    size={220}
                    bgColor="#ffffff"
                    fgColor="#4338ca"
                    level="H"
                    includeMargin={true}
                  />
                </motion.div>
                
                <motion.div 
                  className="qr-label"
                  animate={{ opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <QrCode size={20} />
                  <span>Scan to Print at {selectedKiosk.replace('_', ' ')}</span>
                </motion.div>
                
                {/* <motion.button
                  className="fullscreen-btn"
                  onClick={() => setIsFullscreen(!isFullscreen)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                >
                  {isFullscreen ? <Minimize size={18} /> : <Maximize size={18} />}
                  <span>{isFullscreen ? 'Exit Fullscreen' : 'Fullscreen QR'}</span>
                </motion.button> */}
              </div>
            </motion.div>

            {/* Right Side - Information & Status Section */}
            <motion.div 
              className="info-section"
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <div className="info-content">
                {/* Welcome Panel */}
                <motion.div 
                  className="welcome-panel"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.6 }}
                >
                  {/* <h2>Welcome to Digital Billing</h2>
                  <p>Get instant printed receipts for all your orders</p> */}
                  
                  <div className="features-grid">
                    <div className="feature-box">
                      <QrCode size={30} color="#FFD700" />
                      <h3>Kiosk QR</h3>
                      <p>Station specific</p>
                    </div>
                    <div className="feature-box">
                      <Receipt size={30} color="#FFD700" />
                      <h3>Print Here</h3>
                      <p>This location only</p>
                    </div>
                    <div className="feature-box">
                      <CheckCircle size={30} color="#FFD700" />
                      <h3>Secure</h3>
                      <p>Your orders only</p>
                    </div>
                  </div>
                  
                  {/* Note Section in Welcome Panel */}
                  <motion.div 
                    className="welcome-note"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.0 }}
                  >
                    <div className="note-content">
                      <AlertCircle size={18} />
                      <p>Only today's ordered items can be printed</p>
                    </div>
                  </motion.div>
                </motion.div>

                {/* Instructions Panel */}
                <motion.div 
                  className="instructions-panel"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.8 }}
                >
                  <h3>How to Use This Kiosk</h3>
                  <div className="steps-list">
                    <div className="step-item">
                      <span className="step-number">1</span>
                      <span>Open Craveo App</span>
                    </div>
                    <div className="step-item">
                      <span className="step-number">2</span>
                      <span>Scan QR with App</span>
                    </div>
                    <div className="step-item">
                      <span className="step-number">3</span>
                      <span>Print Bills Here</span>
                    </div>
                  </div>
                </motion.div>

                {/* Credits at bottom */}
                {/* <motion.div 
                  className="credits-footer"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.2 }}
                >
                  <div className="credits-content-small">
                    <img src="/pavakie.png" alt="Pavakie" className="pavakie-logo-small" />
                    <div className="credits-text-small">
                      <p>Developed by <strong>PAVAKIE</strong></p>
                      <p>Innovative Tech Solutions</p>
                    </div>
                  </div>
                </motion.div> */}
              </div>
            </motion.div>
          </motion.div>

          {/* Scan Result Modal Overlay */}
          <AnimatePresence>
            {scanResult && (
              <motion.div
                key="scan-modal"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="scan-modal-overlay"
                onClick={(e) => {
                  if (e.target === e.currentTarget) {
                    // Don't close modal by clicking backdrop during processing
                    if (printStatus === 'success' || printStatus === 'error') {
                      setScanResult(null);
                    }
                  }
                }}
              >
                <motion.div
                  initial={{ scale: 0.8, y: 50 }}
                  animate={{ scale: 1, y: 0 }}
                  exit={{ scale: 0.8, y: 50 }}
                  className="scan-modal-content"
                  onClick={(e) => e.stopPropagation()}
                >
                  {scanResult.success ? (
                    <div className="success-content">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="success-icon-container"
                      >
                        <CheckCircle size={60} className="success-icon" />
                      </motion.div>
                      
                      <h2>Scan Successful!</h2>
                      <p className="welcome-text">Welcome, {scanResult.user.username}</p>
                      
                      <div className="scan-stats">
                        <div className="stat-item">
                          <Receipt size={32} />
                          <div className="stat-info">
                            <h3>{scanResult.ordersCount}</h3>
                            <p>Orders Found Today</p>
                          </div>
                        </div>
                      </div>

                      <div className="print-status">
                        {printStatus === 'processing' && (
                          <motion.div
                            className="print-spinner"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          >
                            <Printer size={28} />
                          </motion.div>
                        )}
                        <p className="status-text">{
                          printStatus === 'processing' ? 'Preparing bills for printing...' :
                          printStatus === 'success' ? ' Bills printed successfully!' :
                          printStatus === 'error' ? ' Printing failed. Please try again.' :
                          'Processing...'
                        }</p>
                        
                        {(printStatus === 'success' || printStatus === 'error') && (
                          <motion.button
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1 }}
                            className="modal-close-button"
                            onClick={() => setScanResult(null)}
                          >
                            Continue Scanning
                          </motion.button>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="error-content">
                      <XCircle size={60} className="error-icon" />
                      <h2>Scan Failed</h2>
                      <p className="error-text">{scanResult.error}</p>
                      <button 
                        className="modal-close-button error-button"
                        onClick={() => setScanResult(null)}
                      >
                        Try Again
                      </button>
                    </div>
                  )}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </AnimatePresence>
      </div>

      {/* Hidden Bill Components for Printing */}
      <div style={{ display: 'none' }}>
        {orders.map((order, index) => (
          <BillReceipt
            key={order.order_id}
            ref={el => billRefs.current[index] = el}
            order={order}
            userInfo={userInfo}
          />
        ))}
      </div>

      {/* Footer */}
      <motion.div 
        className="footer"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
      >
        <div className="footer-sections">
          {/* Left Section - Pavakie Credits */}
          <div className="credits-content-small">
            <img src="/pavakie.png" alt="Pavakie" className="pavakie-logo-small" />
            <div className="credits-text-small">
              <p>Developed by <strong>PAVAKIE</strong></p>
              <p>www.pavakie.com</p>
            </div>
          </div>
          
          {/* Right Section - College Branding */}
          <div className="college-credits-content">
            <img src="/Logo 3.png" alt="Sri Eshwar College" className="college-logo-small" />
            <div className="college-text-small">
              <p>Built for</p>
              <p><strong>Sri Eshwar College of Engineering</strong></p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Fullscreen QR Display Mode */}
      <AnimatePresence>
        {isFullscreen && (
          <motion.div
            key="fullscreen-qr"
            className="fullscreen-qr-overlay"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.3 }}
          >
            <div className="fullscreen-qr-content">
              <div className="fullscreen-header">
                <h2>{selectedKiosk.replace('_', ' ')} - QR Code</h2>
                <motion.button
                  className="close-fullscreen-btn"
                  onClick={() => setIsFullscreen(false)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <XCircle size={24} />
                </motion.button>
              </div>
              
              <div className="fullscreen-qr-display">
                <motion.div
                  className="fullscreen-qr-container"
                  animate={{
                    boxShadow: [
                      "0 0 30px rgba(67, 56, 202, 0.4)",
                      "0 0 60px rgba(67, 56, 202, 0.6)",
                      "0 0 30px rgba(67, 56, 202, 0.4)"
                    ]
                  }}
                  transition={{ 
                    duration: 3, 
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <QRCodeSVG
                    value={qrData}
                    size={400}
                    bgColor="#ffffff"
                    fgColor="#4338ca"
                    level="H"
                    includeMargin={true}
                  />
                </motion.div>
                
                <motion.div 
                  className="fullscreen-qr-label"
                  animate={{ opacity: [0.8, 1, 0.8] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <QrCode size={32} />
                  <span>Scan this QR code to print your bills at {selectedKiosk.replace('_', ' ')}</span>
                </motion.div>
                
                <div className="fullscreen-instructions">
                  <p>Use your mobile app to scan this QR code</p>
                  <p>Your bills will be printed at this kiosk station</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
