import React, { useState, useEffect } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Box from '@mui/material/Box';

// Import components
import Navigation from './components/Navigation';
import Home from './components/Home';
import Student from './components/Student';
import Vendor from './components/Vendor';
import Admin from './components/Admin';

// Import fonts
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';

const theme = createTheme({
  palette: {
    primary: {
      main: '#6a1b9a', // SIES Purple
      light: '#9c27b0',
      dark: '#4a148c',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#ff8f00', // SIES Orange
      light: '#ffab40',
      dark: '#f57c00',
      contrastText: '#ffffff',
    },
    background: {
      default: '#f5f5f5',
      paper: '#ffffff',
    },
  },
  typography: {
    fontFamily: 'Roboto, Arial, sans-serif',
    h3: {
      fontWeight: 600,
      color: '#6a1b9a',
    },
    h4: {
      fontWeight: 500,
      color: '#6a1b9a',
    },
    h5: {
      fontWeight: 500,
      color: '#6a1b9a',
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          textTransform: 'none',
          fontWeight: 500,
          padding: '10px 24px',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
          transition: 'all 0.3s ease',
          '&:hover': {
            transform: 'translateY(-4px)',
            boxShadow: '0 16px 48px rgba(0,0,0,0.15)',
          },
        },
      },
    },
  },
});

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [userType, setUserType] = useState('');
  const [selectedVendor, setSelectedVendor] = useState('sangeetas-kitchen');
  const [mbaProgram, setMbaProgram] = useState('core');
  const [paymentMethod, setPaymentMethod] = useState('monthly');

  // Initialize orders from localStorage
  const [orders, setOrders] = useState(() => {
    const savedOrders = localStorage.getItem('siesOrders');
    return savedOrders ? JSON.parse(savedOrders) : [];
  });

  // Save orders to localStorage whenever orders change
  useEffect(() => {
    localStorage.setItem('siesOrders', JSON.stringify(orders));
  }, [orders]);

  const addOrder = (orderData) => {
    const newOrder = {
      ...orderData,
      id: `ORD${Date.now()}`,
      timestamp: new Date().toISOString(),
      status: 'preparing',
    };
    setOrders(prev => [newOrder, ...prev]);
  };

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders(prev => 
      prev.map(order => 
        order.id === orderId 
          ? { ...order, status: newStatus }
          : order
      )
    );
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home setCurrentPage={setCurrentPage} setUserType={setUserType} />;
      case 'student':
        return (
          <Student 
            orders={orders}
            addOrder={addOrder}
            mbaProgram={mbaProgram}
            setMbaProgram={setMbaProgram}
            paymentMethod={paymentMethod}
            setPaymentMethod={setPaymentMethod}
          />
        );
      case 'vendor':
        return (
          <Vendor 
            orders={orders}
            updateOrderStatus={updateOrderStatus}
            selectedVendor={selectedVendor}
            setSelectedVendor={setSelectedVendor}
          />
        );
      case 'admin':
        return <Admin orders={orders} />;
      default:
        return <Home setCurrentPage={setCurrentPage} setUserType={setUserType} />;
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ 
        minHeight: '100vh', 
        background: 'linear-gradient(135deg, #6a1b9a 0%, #9c27b0 100%)',
      }}>
        <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} />
        <Box sx={{ pt: { xs: 8, sm: 9 }, pb: 4 }}>
          {renderCurrentPage()}
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App;