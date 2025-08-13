import React, { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Badge,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Tab,
  Tabs,
  Divider,
  Alert,
  Snackbar,
  IconButton,
  Tooltip,
  Rating,
  LinearProgress,
  Avatar,
  Paper,
  Stack,
} from '@mui/material';
import {
  Restaurant as RestaurantIcon,
  ShoppingCart as CartIcon,
  CompareArrows as CompareIcon,
  LocalOffer as OfferIcon,
  Receipt as ReceiptIcon,
  Phone as PhoneIcon,
  Star as StarIcon,
  Add as AddIcon,
  Remove as RemoveIcon,
  Close as CloseIcon,
  Schedule as ScheduleIcon,
  LocationOn as LocationIcon,
  TrendingUp as TrendingIcon,
} from '@mui/icons-material';
import mockData from '../data/mockData';

const Student = ({ 
  orders, 
  addOrder, 
  mbaProgram, 
  setMbaProgram, 
  paymentMethod, 
  setPaymentMethod 
}) => {
  const [activeTab, setActiveTab] = useState(0);
  const [selectedVendor, setSelectedVendor] = useState(null);
  const [cart, setCart] = useState({});
  const [orderDialog, setOrderDialog] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [compareMode, setCompareMode] = useState(false);
  const [compareItems, setCompareItems] = useState([]);

  const vendors = Object.values(mockData.vendors);
  const userOrders = orders.filter(order => order.mbaProgram === mbaProgram);

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
    setCompareMode(false);
    setCompareItems([]);
  };

  const addToCart = (vendorId, itemId) => {
    const key = `${vendorId}-${itemId}`;
    setCart(prev => ({
      ...prev,
      [key]: (prev[key] || 0) + 1
    }));
  };

  const removeFromCart = (vendorId, itemId) => {
    const key = `${vendorId}-${itemId}`;
    setCart(prev => ({
      ...prev,
      [key]: Math.max((prev[key] || 0) - 1, 0)
    }));
  };

  const getCartCount = () => {
    return Object.values(cart).reduce((sum, count) => sum + count, 0);
  };

  const getCartTotal = () => {
    return Object.entries(cart).reduce((total, [key, count]) => {
      const [vendorId, itemId] = key.split('-');
      const vendor = mockData.vendors[vendorId];
      const item = vendor?.menu?.[itemId];
      return total + (item?.price || 0) * count;
    }, 0);
  };

  const handlePlaceOrder = () => {
    Object.entries(cart).forEach(([key, count]) => {
      if (count > 0) {
        const [vendorId, itemId] = key.split('-');
        const vendor = mockData.vendors[vendorId];
        const item = vendor?.menu?.[itemId];
        
        if (vendor && item) {
          for (let i = 0; i < count; i++) {
            addOrder({
              vendorId,
              vendorName: vendor.name,
              itemId,
              itemName: item.name,
              price: item.price,
              mbaProgram,
              paymentMethod,
            });
          }
        }
      }
    });
    
    setCart({});
    setOrderDialog(false);
    setSnackbar({
      open: true,
      message: `Order placed successfully! Pickup at ${mockData.pickupLocation}`,
      severity: 'success'
    });
  };

  const handleCompareToggle = (vendorId, itemId) => {
    const itemKey = `${vendorId}-${itemId}`;
    setCompareItems(prev => {
      if (prev.includes(itemKey)) {
        return prev.filter(key => key !== itemKey);
      } else if (prev.length < 3) {
        return [...prev, itemKey];
      }
      return prev;
    });
  };

  const getVendorColor = (vendorId) => {
    const colors = {
      'sangeetas-kitchen': '#6a1b9a',
      'sai-tiffin': '#2196f3',
      'vishal-tiffin': '#4caf50',
      'guju-aunty': '#ff8f00'
    };
    return colors[vendorId] || '#6a1b9a';
  };

  const renderOrderFood = () => (
    <Grid container spacing={4}>
      {vendors.map((vendor) => (
        <Grid item xs={12} key={vendor.id}>
          <Card 
            elevation={8}
            sx={{ 
              borderRadius: 4,
              overflow: 'hidden',
              transition: 'all 0.3s ease',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
              }
            }}
          >
            {/* Vendor Header */}
            <Box
              sx={{
                background: 'white',
                borderLeft: `6px solid ${getVendorColor(vendor.id)}`,
                p: 4,
              }}
            >
              <Grid container spacing={3} alignItems="center">
                <Grid item>
                  <Avatar
                    sx={{
                      width: 80,
                      height: 80,
                      background: `linear-gradient(135deg, ${getVendorColor(vendor.id)}, ${getVendorColor(vendor.id)}dd)`,
                      fontSize: '2rem',
                      fontWeight: 'bold',
                      boxShadow: `0 8px 24px ${getVendorColor(vendor.id)}40`,
                    }}
                  >
                    {vendor.name.charAt(0)}
                  </Avatar>
                </Grid>
                <Grid item xs>
                  <Typography variant="h4" fontWeight="bold" color="text.primary" gutterBottom>
                    {vendor.name}
                  </Typography>
                  {vendor.subtitle && (
                    <Typography variant="h6" color="text.secondary" gutterBottom>
                      {vendor.subtitle}
                    </Typography>
                  )}
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                    <Rating value={vendor.rating} readOnly size="small" />
                    <Typography variant="body1" fontWeight="600" color={getVendorColor(vendor.id)}>
                      {vendor.rating}/5.0
                    </Typography>
                    <Chip 
                      icon={<PhoneIcon sx={{ fontSize: 16 }} />}
                      label={vendor.contact}
                      variant="outlined"
                      sx={{ 
                        borderColor: getVendorColor(vendor.id),
                        color: getVendorColor(vendor.id),
                        fontWeight: 600
                      }}
                    />
                  </Box>
                  <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
                    {vendor.description}
                  </Typography>
                  
                  {vendor.discounts && vendor.discounts.length > 0 && (
                    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                      {vendor.discounts.map((discount, index) => (
                        <Chip
                          key={index}
                          icon={<OfferIcon sx={{ fontSize: 16 }} />}
                          label={discount.description}
                          sx={{
                            background: `${getVendorColor(vendor.id)}15`,
                            color: getVendorColor(vendor.id),
                            fontWeight: 600,
                            border: `1px solid ${getVendorColor(vendor.id)}30`
                          }}
                        />
                      ))}
                    </Box>
                  )}
                </Grid>
              </Grid>
            </Box>

            {/* Menu Items */}
            <Box sx={{ p: 2 }}>
              <Grid container spacing={2}>
                {vendor.menu && Object.entries(vendor.menu).map(([itemId, item]) => (
                  <Grid item xs={12} sm={6} lg={4} key={itemId}>
                    <Card
                      elevation={2}
                      sx={{
                        height: '100%',
                        borderRadius: 3,
                        transition: 'all 0.3s ease',
                        border: `1px solid ${getVendorColor(vendor.id)}20`,
                        '&:hover': {
                          transform: 'translateY(-4px)',
                          boxShadow: `0 12px 32px ${getVendorColor(vendor.id)}30`,
                          borderColor: getVendorColor(vendor.id),
                        },
                        position: 'relative',
                      }}
                    >
                      {item.isPopular && (
                        <Chip
                          label="Popular"
                          size="small"
                          sx={{
                            position: 'absolute',
                            top: 12,
                            right: 12,
                            background: '#ff8f00',
                            color: 'white',
                            fontWeight: 'bold',
                            zIndex: 1,
                          }}
                        />
                      )}
                      {item.isSpecial && (
                        <Chip
                          label="Special"
                          size="small"
                          sx={{
                            position: 'absolute',
                            top: 12,
                            right: 12,
                            background: '#4caf50',
                            color: 'white',
                            fontWeight: 'bold',
                            zIndex: 1,
                          }}
                        />
                      )}
                      
                      <CardContent sx={{ p: 3 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                          <Typography variant="h4" sx={{ mr: 2 }}>
                            {item.image}
                          </Typography>
                          <Typography variant="h6" fontWeight="bold" color="text.primary">
                            {item.name}
                          </Typography>
                        </Box>
                        
                        <Typography variant="body2" color="text.secondary" paragraph>
                          {item.description}
                        </Typography>
                        
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                          <Typography variant="h5" fontWeight="bold" color={getVendorColor(vendor.id)}>
                            ₹{item.price}
                          </Typography>
                          <Chip 
                            label={item.category} 
                            size="small" 
                            variant="outlined" 
                            sx={{ 
                              borderColor: getVendorColor(vendor.id),
                              color: getVendorColor(vendor.id),
                              fontWeight: 600
                            }}
                          />
                        </Box>

                        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                          {compareMode ? (
                            <Button
                              variant={compareItems.includes(`${vendor.id}-${itemId}`) ? "contained" : "outlined"}
                              color="secondary"
                              size="small"
                              fullWidth
                              onClick={() => handleCompareToggle(vendor.id, itemId)}
                              disabled={!compareItems.includes(`${vendor.id}-${itemId}`) && compareItems.length >= 3}
                            >
                              {compareItems.includes(`${vendor.id}-${itemId}`) ? "Remove" : "Compare"}
                            </Button>
                          ) : (
                            <>
                              <Box sx={{ 
                                display: 'flex', 
                                alignItems: 'center', 
                                border: `2px solid ${getVendorColor(vendor.id)}30`,
                                borderRadius: 2,
                                p: 0.5
                              }}>
                                <IconButton
                                  size="small"
                                  onClick={() => removeFromCart(vendor.id, itemId)}
                                  disabled={!cart[`${vendor.id}-${itemId}`]}
                                  sx={{ color: getVendorColor(vendor.id) }}
                                >
                                  <RemoveIcon />
                                </IconButton>
                                <Typography 
                                  variant="h6" 
                                  sx={{ 
                                    minWidth: 30, 
                                    textAlign: 'center',
                                    color: getVendorColor(vendor.id),
                                    fontWeight: 'bold'
                                  }}
                                >
                                  {cart[`${vendor.id}-${itemId}`] || 0}
                                </Typography>
                                <IconButton
                                  size="small"
                                  onClick={() => addToCart(vendor.id, itemId)}
                                  sx={{ color: getVendorColor(vendor.id) }}
                                >
                                  <AddIcon />
                                </IconButton>
                              </Box>
                              <Button
                                variant="contained"
                                size="large"
                                onClick={() => addToCart(vendor.id, itemId)}
                                fullWidth
                                sx={{
                                  background: `linear-gradient(135deg, ${getVendorColor(vendor.id)}, ${getVendorColor(vendor.id)}dd)`,
                                  fontWeight: 600,
                                  borderRadius: 2,
                                  '&:hover': {
                                    background: `linear-gradient(135deg, ${getVendorColor(vendor.id)}dd, ${getVendorColor(vendor.id)})`,
                                  }
                                }}
                              >
                                Add to Cart
                              </Button>
                            </>
                          )}
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Box>
          </Card>
        </Grid>
      ))}
    </Grid>
  );

  const renderCompareView = () => {
    if (compareItems.length === 0) {
      return (
        <Paper elevation={4} sx={{ p: 4, borderRadius: 3 }}>
          <Alert 
            severity="info" 
            sx={{ 
              fontSize: '1.1rem',
              '& .MuiAlert-message': { fontWeight: 500 }
            }}
          >
            Select items from different vendors to compare prices and features.
          </Alert>
        </Paper>
      );
    }

    const itemsToCompare = compareItems.map(key => {
      const [vendorId, itemId] = key.split('-');
      const vendor = mockData.vendors[vendorId];
      const item = vendor?.menu?.[itemId];
      return { vendor, item, key };
    }).filter(({ vendor, item }) => vendor && item);

    return (
      <Grid container spacing={3}>
        {itemsToCompare.map(({ vendor, item, key }) => (
          <Grid item xs={12} md={4} key={key}>
            <Card 
              elevation={8} 
              sx={{ 
                height: '100%',
                borderRadius: 3,
                border: `2px solid ${getVendorColor(vendor.id)}30`,
                '&:hover': {
                  borderColor: getVendorColor(vendor.id),
                  transform: 'translateY(-4px)',
                }
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" fontWeight="bold" gutterBottom>
                  {item.name}
                </Typography>
                <Typography variant="subtitle1" color={getVendorColor(vendor.id)} fontWeight="600" gutterBottom>
                  {vendor.name}
                </Typography>
                <Typography variant="h4" color={getVendorColor(vendor.id)} fontWeight="bold" gutterBottom>
                  ₹{item.price}
                </Typography>
                <Typography variant="body2" color="text.secondary" paragraph>
                  {item.description}
                </Typography>
                <Box sx={{ display: 'flex', gap: 1, mb: 3, flexWrap: 'wrap' }}>
                  <Chip label={item.category} size="small" variant="outlined" />
                  {item.isPopular && <Chip label="Popular" size="small" color="secondary" />}
                  {item.isSpecial && <Chip label="Special" size="small" color="success" />}
                </Box>
                <Button
                  variant="contained"
                  fullWidth
                  size="large"
                  onClick={() => addToCart(vendor.id, item.id)}
                  sx={{
                    background: `linear-gradient(135deg, ${getVendorColor(vendor.id)}, ${getVendorColor(vendor.id)}dd)`,
                    fontWeight: 600,
                  }}
                >
                  Add to Cart
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    );
  };

  const renderMyOrders = () => (
    <Box>
      <Alert 
        severity="info" 
        icon={<LocationIcon />}
        sx={{ 
          mb: 4,
          p: 3,
          borderRadius: 3,
          fontSize: '1.1rem',
          '& .MuiAlert-message': { fontWeight: 500 }
        }}
      >
        <Typography variant="h6" fontWeight="bold" gutterBottom>
          Pickup Location: {mockData.pickupLocation}
        </Typography>
        <Typography variant="body1">
          All orders will be available at the ground floor desk for collection.
        </Typography>
      </Alert>

      {userOrders.length === 0 ? (
        <Paper elevation={8} sx={{ textAlign: 'center', py: 8, borderRadius: 4 }}>
          <ReceiptIcon sx={{ fontSize: 80, color: 'text.secondary', mb: 3 }} />
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            No orders yet
          </Typography>
          <Typography variant="h6" color="text.secondary" paragraph>
            Start ordering from our amazing vendors!
          </Typography>
          <Button 
            variant="contained" 
            size="large"
            onClick={() => setActiveTab(0)}
            sx={{ 
              px: 4,
              py: 1.5,
              borderRadius: 3,
              fontWeight: 600,
              fontSize: '1.1rem'
            }}
          >
            Browse Vendors
          </Button>
        </Paper>
      ) : (
        <Grid container spacing={3}>
          {userOrders.map((order) => (
            <Grid item xs={12} md={6} key={order.id}>
              <Card 
                elevation={6}
                sx={{ 
                  borderRadius: 3,
                  border: order.status === 'ready' ? '2px solid #4caf50' : '2px solid #ff9800',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: '0 16px 32px rgba(0,0,0,0.15)',
                  }
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                    <Box>
                      <Typography variant="h6" fontWeight="bold" gutterBottom>
                        {order.itemName}
                      </Typography>
                      <Typography variant="body1" color="text.secondary" fontWeight="500">
                        {order.vendorName}
                      </Typography>
                    </Box>
                    <Chip
                      label={order.status}
                      color={order.status === 'ready' ? 'success' : 'warning'}
                      icon={order.status === 'ready' ? <StarIcon /> : <ScheduleIcon />}
                      sx={{ fontWeight: 600 }}
                    />
                  </Box>
                  
                  <Typography variant="h5" color="primary" fontWeight="bold" gutterBottom>
                    ₹{order.price}
                  </Typography>
                  
                  <Box sx={{ display: 'flex', justify: 'space-between', alignItems: 'center', mt: 2 }}>
                    <Typography variant="body2" color="text.secondary" fontWeight="500">
                      Order ID: {order.id}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" fontWeight="500">
                      {new Date(order.timestamp).toLocaleString()}
                    </Typography>
                  </Box>
                  
                  {order.status === 'preparing' && (
                    <Box sx={{ mt: 3 }}>
                      <Typography variant="body1" gutterBottom fontWeight="500">
                        Estimated time: 15-20 minutes
                      </Typography>
                      <LinearProgress 
                        sx={{ 
                          height: 8, 
                          borderRadius: 4,
                          '& .MuiLinearProgress-bar': {
                            borderRadius: 4,
                          }
                        }} 
                      />
                    </Box>
                  )}
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );

  return (
    <Box sx={{ minHeight: '100vh', pb: 6 }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Paper
          elevation={8}
          sx={{
            background: 'white',
            borderRadius: 4,
            p: 4,
            mb: 4,
            border: '1px solid rgba(106, 27, 154, 0.1)',
          }}
        >
          <Typography variant="h3" fontWeight="bold" color="primary.main" gutterBottom>
            Student Portal
          </Typography>
          <Typography variant="h6" color="text.secondary" paragraph>
            Welcome! Select your preferences and start ordering from campus vendors.
          </Typography>

          {/* Preferences */}
          <Grid container spacing={3}>
            <Grid item xs={12} md={4}>
              <FormControl fullWidth>
                <InputLabel>MBA Program</InputLabel>
                <Select
                  value={mbaProgram}
                  onChange={(e) => setMbaProgram(e.target.value)}
                  sx={{ borderRadius: 2 }}
                >
                  {Object.entries(mockData.mbaPrograms).map(([key, label]) => (
                    <MenuItem key={key} value={key}>{label}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={4}>
              <FormControl fullWidth>
                <InputLabel>Payment Method</InputLabel>
                <Select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  sx={{ borderRadius: 2 }}
                >
                  {Object.entries(mockData.paymentMethods).map(([key, label]) => (
                    <MenuItem key={key} value={key}>{label}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={4}>
              <Badge badgeContent={getCartCount()} color="secondary">
                <Button
                  variant="contained"
                  color="secondary"
                  startIcon={<CartIcon />}
                  fullWidth
                  size="large"
                  onClick={() => setOrderDialog(true)}
                  disabled={getCartCount() === 0}
                  sx={{
                    py: 2,
                    borderRadius: 2,
                    fontWeight: 600,
                    fontSize: '1.1rem',
                  }}
                >
                  View Cart (₹{getCartTotal()})
                </Button>
              </Badge>
            </Grid>
          </Grid>
        </Paper>

        {/* Navigation Tabs */}
        <Paper elevation={6} sx={{ mb: 4, borderRadius: 3, overflow: 'hidden' }}>
          <Tabs
            value={activeTab}
            onChange={handleTabChange}
            variant="fullWidth"
            sx={{
              '& .MuiTab-root': {
                py: 3,
                fontSize: '1.1rem',
                fontWeight: 600,
                minHeight: 80,
              }
            }}
          >
            <Tab icon={<RestaurantIcon sx={{ fontSize: 28 }} />} label="Order Food" />
            <Tab icon={<CompareIcon sx={{ fontSize: 28 }} />} label="Compare Prices" />
            <Tab icon={<OfferIcon sx={{ fontSize: 28 }} />} label="Discounts" />
            <Tab icon={<ReceiptIcon sx={{ fontSize: 28 }} />} label="My Orders" />
          </Tabs>
        </Paper>

        {/* Content based on active tab */}
        <Box sx={{ mt: 4 }}>
          {activeTab === 0 && renderOrderFood()}
          {activeTab === 1 && (
            <Box>
              <Paper elevation={6} sx={{ p: 4, mb: 4, borderRadius: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="h4" fontWeight="bold" color="primary.main">
                    Compare Prices
                  </Typography>
                  <Button
                    variant={compareMode ? "contained" : "outlined"}
                    color="secondary"
                    size="large"
                    onClick={() => setCompareMode(!compareMode)}
                    sx={{ fontWeight: 600, px: 3 }}
                  >
                    {compareMode ? "Exit Compare" : "Enter Compare Mode"}
                  </Button>
                </Box>
              </Paper>
              {compareMode ? renderOrderFood() : renderCompareView()}
            </Box>
          )}
          {activeTab === 2 && (
            <Grid container spacing={3}>
              {vendors.filter(vendor => vendor.discounts && vendor.discounts.length > 0).map(vendor => (
                vendor.discounts.map((discount, index) => (
                  <Grid item xs={12} md={6} key={`${vendor.id}-${index}`}>
                    <Card elevation={6} sx={{ borderRadius: 3, border: `2px solid ${getVendorColor(vendor.id)}30` }}>
                      <CardContent sx={{ p: 3 }}>
                        <Typography variant="h6" fontWeight="bold" gutterBottom>
                          {vendor.name}
                        </Typography>
                        <Chip
                          icon={<OfferIcon />}
                          label={discount.description}
                          sx={{
                            mb: 2,
                            background: `${getVendorColor(vendor.id)}15`,
                            color: getVendorColor(vendor.id),
                            fontWeight: 600,
                            fontSize: '1rem',
                            p: 2,
                          }}
                        />
                        <Typography variant="body1" color="text.secondary" fontWeight="500">
                          Use code: <strong style={{ color: getVendorColor(vendor.id) }}>{discount.code}</strong>
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                ))
              )).flat()}
            </Grid>
          )}
          {activeTab === 3 && renderMyOrders()}
        </Box>

        {/* Cart Dialog - FIXED TYPOGRAPHY NESTING */}
        <Dialog 
          open={orderDialog} 
          onClose={() => setOrderDialog(false)} 
          maxWidth="md" 
          fullWidth
          PaperProps={{
            sx: { borderRadius: 3 }
          }}
        >
          <DialogTitle sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Box>Your Cart</Box>
              <IconButton onClick={() => setOrderDialog(false)}>
                <CloseIcon />
              </IconButton>
            </Box>
          </DialogTitle>
          <DialogContent sx={{ p: 3 }}>
            {Object.entries(cart).map(([key, count]) => {
              if (count === 0) return null;
              const [vendorId, itemId] = key.split('-');
              const vendor = mockData.vendors[vendorId];
              const item = vendor?.menu?.[itemId];
              
              if (!vendor || !item) return null;
              
              return (
                <Box key={key} sx={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center', 
                  py: 3, 
                  borderBottom: '1px solid #eee',
                  '&:last-child': { borderBottom: 'none' }
                }}>
                  <Box>
                    <Typography variant="h6" fontWeight="bold">{item.name}</Typography>
                    <Typography variant="body1" color="text.secondary">{vendor.name}</Typography>
                    <Typography variant="body1" color="primary" fontWeight="600">₹{item.price} each</Typography>
                  </Box>
                  <Box sx={{ textAlign: 'right' }}>
                    <Typography variant="body1" fontWeight="500">Qty: {count}</Typography>
                    <Typography variant="h6" color="primary" fontWeight="bold">₹{item.price * count}</Typography>
                  </Box>
                </Box>
              );
            })}
            <Divider sx={{ my: 3 }} />
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="h5" fontWeight="bold">Total:</Typography>
              <Typography variant="h4" color="primary" fontWeight="bold">₹{getCartTotal()}</Typography>
            </Box>
          </DialogContent>
          <DialogActions sx={{ p: 3, gap: 2 }}>
            <Button 
              onClick={() => setOrderDialog(false)}
              size="large"
              sx={{ px: 3, fontWeight: 600 }}
            >
              Continue Shopping
            </Button>
            <Button 
              variant="contained" 
              onClick={handlePlaceOrder} 
              size="large"
              sx={{ px: 4, fontWeight: 600 }}
            >
              Place Order
            </Button>
          </DialogActions>
        </Dialog>

        {/* Snackbar */}
        <Snackbar
          open={snackbar.open}
          autoHideDuration={6000}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
        >
          <Alert 
            severity={snackbar.severity} 
            onClose={() => setSnackbar({ ...snackbar, open: false })}
            sx={{ fontWeight: 500 }}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Container>
    </Box>
  );
};

export default Student;