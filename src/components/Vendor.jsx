import React, { useState } from 'react';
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
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Alert,
  Snackbar,
  Tab,
  Tabs,
  Avatar,
  LinearProgress,
  Divider,
  Stack,
  Badge,
} from '@mui/material';
import {
  Store as StoreIcon,
  Restaurant as RestaurantIcon,
  Notifications as NotificationIcon,
  TrendingUp as TrendingIcon,
  Edit as EditIcon,
  Check as CheckIcon,
  Schedule as ScheduleIcon,
  Add as AddIcon,
  Delete as DeleteIcon,
  Phone as PhoneIcon,
  Star as StarIcon,
  Analytics as AnalyticsIcon,
  AccessTime as TimeIcon,
  MonetizationOn as MoneyIcon,
} from '@mui/icons-material';
import mockData from '../data/mockData';

const Vendor = ({ orders, updateOrderStatus, selectedVendor, setSelectedVendor }) => {
  const [activeTab, setActiveTab] = useState(0);
  const [editDialog, setEditDialog] = useState(false);
  const [newItemDialog, setNewItemDialog] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [editingItem, setEditingItem] = useState(null);
  const [newItem, setNewItem] = useState({
    name: '',
    price: '',
    category: '',
    description: '',
    image: '🍛'
  });

  const vendor = mockData.vendors[selectedVendor];
  const vendorOrders = orders.filter(order => order.vendorId === selectedVendor);
  const pendingOrders = vendorOrders.filter(order => order.status === 'preparing');
  const completedOrders = vendorOrders.filter(order => order.status === 'ready');

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const handleStatusUpdate = (orderId, newStatus) => {
    updateOrderStatus(orderId, newStatus);
    setSnackbar({
      open: true,
      message: `Order ${orderId} marked as ${newStatus}`,
      severity: 'success'
    });
  };

  const getOrderStats = () => {
    const today = new Date().toDateString();
    const todayOrders = vendorOrders.filter(order => 
      new Date(order.timestamp).toDateString() === today
    );
    const todayRevenue = todayOrders.reduce((sum, order) => sum + order.price, 0);
    
    return {
      totalOrders: vendorOrders.length,
      todayOrders: todayOrders.length,
      todayRevenue,
      pendingCount: pendingOrders.length,
      avgOrderValue: vendorOrders.length > 0 ? Math.round(vendorOrders.reduce((sum, order) => sum + order.price, 0) / vendorOrders.length) : 0
    };
  };

  const stats = getOrderStats();

  const handleEditItem = (itemId, item) => {
    setEditingItem({ id: itemId, ...item });
    setEditDialog(true);
  };

  const handleAddNewItem = () => {
    setSnackbar({
      open: true,
      message: 'New item would be added to menu',
      severity: 'info'
    });
    setNewItemDialog(false);
    setNewItem({ name: '', price: '', category: '', description: '', image: '🍛' });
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

  const renderDashboard = () => (
    <Box>
      {/* Vendor Info Card */}
      <Paper
        elevation={0}
        sx={{
          background: 'white',
          borderRadius: 4,
          p: 4,
          mb: 4,
          border: `3px solid ${getVendorColor(selectedVendor)}20`,
          position: 'relative',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 6,
            background: `linear-gradient(90deg, ${getVendorColor(selectedVendor)}, ${getVendorColor(selectedVendor)}dd)`,
          }
        }}
      >
        <Grid container spacing={3} alignItems="center">
          <Grid item>
            <Avatar
              sx={{
                width: 100,
                height: 100,
                background: `linear-gradient(135deg, ${getVendorColor(selectedVendor)}, ${getVendorColor(selectedVendor)}dd)`,
                fontSize: '2.5rem',
                fontWeight: 'bold',
                boxShadow: `0 12px 30px ${getVendorColor(selectedVendor)}40`,
              }}
            >
              {vendor.name.charAt(0)}
            </Avatar>
          </Grid>
          <Grid item xs>
            <Typography variant="h3" fontWeight="bold" color="text.primary" gutterBottom>
              {vendor.name}
            </Typography>
            {vendor.subtitle && (
              <Typography variant="h6" color="text.secondary" gutterBottom sx={{ fontWeight: 500 }}>
                {vendor.subtitle}
              </Typography>
            )}
            <Stack direction="row" spacing={3} alignItems="center" sx={{ mb: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <StarIcon sx={{ color: '#ffa726' }} />
                <Typography variant="h6" fontWeight="600" color={getVendorColor(selectedVendor)}>
                  {vendor.rating}/5.0
                </Typography>
              </Box>
              <Chip 
                icon={<PhoneIcon sx={{ fontSize: 16 }} />}
                label={vendor.contact}
                variant="outlined"
                sx={{ 
                  borderColor: getVendorColor(selectedVendor),
                  color: getVendorColor(selectedVendor),
                  fontWeight: 600,
                  fontSize: '0.95rem'
                }}
              />
            </Stack>
            <Typography variant="body1" color="text.secondary" sx={{ fontSize: '1.1rem', lineHeight: 1.6 }}>
              {vendor.description}
            </Typography>
          </Grid>
        </Grid>
      </Paper>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card
            elevation={0}
            sx={{
              background: 'white',
              borderRadius: 3,
              border: '2px solid #ff980020',
              transition: 'all 0.3s ease',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: '0 12px 30px rgba(255, 152, 0, 0.2)',
              }
            }}
          >
            <CardContent sx={{ textAlign: 'center', p: 3 }}>
              <Box
                sx={{
                  width: 70,
                  height: 70,
                  borderRadius: '50%',
                  backgroundColor: '#fff3e0',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mx: 'auto',
                  mb: 2,
                }}
              >
                <Badge badgeContent={stats.pendingCount} color="error">
                  <NotificationIcon sx={{ fontSize: 32, color: '#ff9800' }} />
                </Badge>
              </Box>
              <Typography variant="h3" fontWeight="bold" color="#ff9800" gutterBottom>
                {stats.pendingCount}
              </Typography>
              <Typography variant="h6" color="text.secondary" fontWeight="600">
                Pending Orders
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} sm={6} md={3}>
          <Card
            elevation={0}
            sx={{
              background: 'white',
              borderRadius: 3,
              border: '2px solid #6a1b9a20',
              transition: 'all 0.3s ease',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: '0 12px 30px rgba(106, 27, 154, 0.2)',
              }
            }}
          >
            <CardContent sx={{ textAlign: 'center', p: 3 }}>
              <Box
                sx={{
                  width: 70,
                  height: 70,
                  borderRadius: '50%',
                  backgroundColor: '#f3e5f5',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mx: 'auto',
                  mb: 2,
                }}
              >
                <TrendingIcon sx={{ fontSize: 32, color: '#6a1b9a' }} />
              </Box>
              <Typography variant="h3" fontWeight="bold" color="#6a1b9a" gutterBottom>
                {stats.todayOrders}
              </Typography>
              <Typography variant="h6" color="text.secondary" fontWeight="600">
                Today's Orders
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} sm={6} md={3}>
          <Card
            elevation={0}
            sx={{
              background: 'white',
              borderRadius: 3,
              border: '2px solid #4caf5020',
              transition: 'all 0.3s ease',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: '0 12px 30px rgba(76, 175, 80, 0.2)',
              }
            }}
          >
            <CardContent sx={{ textAlign: 'center', p: 3 }}>
              <Box
                sx={{
                  width: 70,
                  height: 70,
                  borderRadius: '50%',
                  backgroundColor: '#e8f5e8',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mx: 'auto',
                  mb: 2,
                }}
              >
                <MoneyIcon sx={{ fontSize: 32, color: '#4caf50' }} />
              </Box>
              <Typography variant="h3" fontWeight="bold" color="#4caf50" gutterBottom>
                ₹{stats.todayRevenue}
              </Typography>
              <Typography variant="h6" color="text.secondary" fontWeight="600">
                Today's Revenue
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} sm={6} md={3}>
          <Card
            elevation={0}
            sx={{
              background: 'white',
              borderRadius: 3,
              border: '2px solid #ff8f0020',
              transition: 'all 0.3s ease',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: '0 12px 30px rgba(255, 143, 0, 0.2)',
              }
            }}
          >
            <CardContent sx={{ textAlign: 'center', p: 3 }}>
              <Box
                sx={{
                  width: 70,
                  height: 70,
                  borderRadius: '50%',
                  backgroundColor: '#fff8e1',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mx: 'auto',
                  mb: 2,
                }}
              >
                <RestaurantIcon sx={{ fontSize: 32, color: '#ff8f00' }} />
              </Box>
              <Typography variant="h3" fontWeight="bold" color="#ff8f00" gutterBottom>
                ₹{stats.avgOrderValue}
              </Typography>
              <Typography variant="h6" color="text.secondary" fontWeight="600">
                Avg Order Value
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Recent Orders */}
      <Card elevation={0} sx={{ background: 'white', borderRadius: 4, border: '1px solid #e0e0e0' }}>
        <CardContent sx={{ p: 4 }}>
          <Typography variant="h5" fontWeight="bold" gutterBottom color="text.primary">
            Recent Orders
          </Typography>
          {pendingOrders.length === 0 ? (
            <Alert 
              severity="info" 
              sx={{ 
                borderRadius: 3,
                '& .MuiAlert-message': { fontSize: '1.1rem', fontWeight: 500 }
              }}
            >
              No pending orders at the moment.
            </Alert>
          ) : (
            <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid #e0e0e0', borderRadius: 3 }}>
              <Table>
                <TableHead>
                  <TableRow sx={{ backgroundColor: '#f8f9fa' }}>
                    <TableCell sx={{ fontWeight: 600, fontSize: '1rem' }}>Order ID</TableCell>
                    <TableCell sx={{ fontWeight: 600, fontSize: '1rem' }}>Item</TableCell>
                    <TableCell sx={{ fontWeight: 600, fontSize: '1rem' }}>Student</TableCell>
                    <TableCell sx={{ fontWeight: 600, fontSize: '1rem' }}>Amount</TableCell>
                    <TableCell sx={{ fontWeight: 600, fontSize: '1rem' }}>Time</TableCell>
                    <TableCell sx={{ fontWeight: 600, fontSize: '1rem' }}>Action</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {pendingOrders.slice(0, 5).map((order) => (
                    <TableRow key={order.id} sx={{ '&:hover': { backgroundColor: '#f8f9fa' } }}>
                      <TableCell sx={{ fontWeight: 500 }}>{order.id}</TableCell>
                      <TableCell sx={{ fontWeight: 500 }}>{order.itemName}</TableCell>
                      <TableCell>
                        <Chip 
                          label={order.mbaProgram} 
                          size="small" 
                          color="primary" 
                          variant="outlined"
                          sx={{ fontWeight: 500 }}
                        />
                      </TableCell>
                      <TableCell sx={{ fontWeight: 600, color: '#4caf50' }}>₹{order.price}</TableCell>
                      <TableCell sx={{ fontWeight: 500 }}>
                        {new Date(order.timestamp).toLocaleTimeString()}
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="contained"
                          color="success"
                          size="small"
                          startIcon={<CheckIcon />}
                          onClick={() => handleStatusUpdate(order.id, 'ready')}
                          sx={{ fontWeight: 600 }}
                        >
                          Mark Ready
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </CardContent>
      </Card>
    </Box>
  );

  const renderOrders = () => (
    <Box>
      <Paper elevation={0} sx={{ background: 'white', borderRadius: 4, p: 4, mb: 4, border: '1px solid #e0e0e0' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h4" fontWeight="bold" color="text.primary">
            Order Management
          </Typography>
          <Stack direction="row" spacing={2}>
            <Chip 
              label={`${pendingOrders.length} Pending`} 
              color="warning" 
              icon={<ScheduleIcon />}
              sx={{ fontWeight: 600, fontSize: '1rem', px: 2 }}
            />
            <Chip 
              label={`${completedOrders.length} Ready`} 
              color="success" 
              icon={<CheckIcon />}
              sx={{ fontWeight: 600, fontSize: '1rem', px: 2 }}
            />
          </Stack>
        </Box>
      </Paper>

      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <Card elevation={0} sx={{ background: 'white', borderRadius: 4, border: '2px solid #ff980020', height: '100%' }}>
            <CardContent sx={{ p: 4 }}>
              <Typography variant="h5" fontWeight="bold" gutterBottom sx={{ color: '#ff9800', display: 'flex', alignItems: 'center', gap: 1 }}>
                <ScheduleIcon /> Pending Orders
              </Typography>
              {pendingOrders.length === 0 ? (
                <Typography color="text.secondary" sx={{ fontSize: '1.1rem', fontWeight: 500, textAlign: 'center', py: 4 }}>
                  No pending orders
                </Typography>
              ) : (
                <Stack spacing={3}>
                  {pendingOrders.map((order) => (
                    <Paper 
                      key={order.id} 
                      elevation={0}
                      sx={{ 
                        p: 3, 
                        border: '1px solid #ff980030', 
                        borderRadius: 3,
                        transition: 'all 0.3s ease',
                        '&:hover': { 
                          backgroundColor: '#fff8e1',
                          transform: 'translateX(8px)',
                          borderColor: '#ff9800'
                        }
                      }}
                    >
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                        <Typography variant="h6" fontWeight="bold" color="text.primary">
                          {order.itemName}
                        </Typography>
                        <Typography variant="h5" fontWeight="bold" color="#4caf50">
                          ₹{order.price}
                        </Typography>
                      </Box>
                      <Typography variant="body1" color="text.secondary" gutterBottom sx={{ fontWeight: 500 }}>
                        Order ID: {order.id} • {order.mbaProgram} Student
                      </Typography>
                      <Typography variant="body2" color="text.secondary" gutterBottom sx={{ fontWeight: 500 }}>
                        Ordered at: {new Date(order.timestamp).toLocaleString()}
                      </Typography>
                      <Button
                        variant="contained"
                        color="success"
                        startIcon={<CheckIcon />}
                        onClick={() => handleStatusUpdate(order.id, 'ready')}
                        fullWidth
                        size="large"
                        sx={{ 
                          mt: 2,
                          fontWeight: 600,
                          borderRadius: 2,
                          py: 1.5
                        }}
                      >
                        Mark as Ready
                      </Button>
                    </Paper>
                  ))}
                </Stack>
              )}
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card elevation={0} sx={{ background: 'white', borderRadius: 4, border: '2px solid #4caf5020', height: '100%' }}>
            <CardContent sx={{ p: 4 }}>
              <Typography variant="h5" fontWeight="bold" gutterBottom sx={{ color: '#4caf50', display: 'flex', alignItems: 'center', gap: 1 }}>
                <CheckIcon /> Ready for Pickup
              </Typography>
              {completedOrders.length === 0 ? (
                <Typography color="text.secondary" sx={{ fontSize: '1.1rem', fontWeight: 500, textAlign: 'center', py: 4 }}>
                  No orders ready for pickup
                </Typography>
              ) : (
                <Stack spacing={3}>
                  {completedOrders.map((order) => (
                    <Paper 
                      key={order.id} 
                      elevation={0}
                      sx={{ 
                        p: 3, 
                        border: '1px solid #4caf5030', 
                        borderRadius: 3,
                        backgroundColor: '#e8f5e8',
                        transition: 'all 0.3s ease',
                        '&:hover': { 
                          backgroundColor: '#c8e6c9',
                          transform: 'translateX(8px)',
                        }
                      }}
                    >
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                        <Typography variant="h6" fontWeight="bold" color="text.primary">
                          {order.itemName}
                        </Typography>
                        <Typography variant="h5" fontWeight="bold" color="#4caf50">
                          ₹{order.price}
                        </Typography>
                      </Box>
                      <Typography variant="body1" color="text.secondary" gutterBottom sx={{ fontWeight: 500 }}>
                        Order ID: {order.id} • {order.mbaProgram} Student
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
                        Ready since: {new Date(order.timestamp).toLocaleString()}
                      </Typography>
                      <Chip 
                        label="Ready for Pickup" 
                        color="success" 
                        sx={{ mt: 2, fontWeight: 600, fontSize: '0.9rem' }}
                      />
                    </Paper>
                  ))}
                </Stack>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );

  const renderMenu = () => (
    <Box>
      <Paper elevation={0} sx={{ background: 'white', borderRadius: 4, p: 4, mb: 4, border: '1px solid #e0e0e0' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h4" fontWeight="bold" color="text.primary">
            Menu Management
          </Typography>
          <Button
            variant="contained"
            color="secondary"
            startIcon={<AddIcon />}
            onClick={() => setNewItemDialog(true)}
            size="large"
            sx={{ fontWeight: 600, px: 3, py: 1.5, borderRadius: 3 }}
          >
            Add New Item
          </Button>
        </Box>
      </Paper>

      <Grid container spacing={3}>
        {Object.entries(vendor.menu).map(([itemId, item]) => (
          <Grid item xs={12} sm={6} md={4} key={itemId}>
            <Card 
              elevation={0} 
              sx={{ 
                height: '100%',
                background: 'white',
                borderRadius: 4,
                border: '1px solid #e0e0e0',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: '0 12px 30px rgba(0,0,0,0.1)',
                  borderColor: getVendorColor(selectedVendor),
                }
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flex: 1 }}>
                    <Typography variant="h4">{item.image}</Typography>
                    <Typography variant="h6" fontWeight="bold" color="text.primary">
                      {item.name}
                    </Typography>
                  </Box>
                  <IconButton
                    onClick={() => handleEditItem(itemId, item)}
                    sx={{ 
                      color: getVendorColor(selectedVendor),
                      '&:hover': { backgroundColor: `${getVendorColor(selectedVendor)}10` }
                    }}
                  >
                    <EditIcon />
                  </IconButton>
                </Box>
                
                <Typography variant="body1" color="text.secondary" paragraph sx={{ lineHeight: 1.6 }}>
                  {item.description}
                </Typography>
                
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                  <Typography variant="h5" fontWeight="bold" color={getVendorColor(selectedVendor)}>
                    ₹{item.price}
                  </Typography>
                  <Chip 
                    label={item.category} 
                    variant="outlined" 
                    sx={{ 
                      borderColor: getVendorColor(selectedVendor),
                      color: getVendorColor(selectedVendor),
                      fontWeight: 600
                    }}
                  />
                </Box>

                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                  {item.isPopular && (
                    <Chip label="Popular" size="small" color="secondary" sx={{ fontWeight: 600 }} />
                  )}
                  {item.isSpecial && (
                    <Chip label="Special" size="small" color="success" sx={{ fontWeight: 600 }} />
                  )}
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );

  const renderAnalytics = () => (
    <Box>
      <Paper elevation={0} sx={{ background: 'white', borderRadius: 4, p: 4, mb: 4, border: '1px solid #e0e0e0' }}>
        <Typography variant="h4" fontWeight="bold" color="text.primary" gutterBottom>
          Analytics & Insights
        </Typography>
      </Paper>
      
      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <Card elevation={0} sx={{ background: 'white', borderRadius: 4, border: '1px solid #e0e0e0' }}>
            <CardContent sx={{ p: 4 }}>
              <Typography variant="h5" fontWeight="bold" gutterBottom color="text.primary">
                Order Distribution by Program
              </Typography>
              {['core', 'pharma', 'biotech'].map(program => {
                const programOrders = vendorOrders.filter(order => order.mbaProgram === program);
                const percentage = vendorOrders.length > 0 ? (programOrders.length / vendorOrders.length) * 100 : 0;
                
                return (
                  <Box key={program} sx={{ mb: 3 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body1" fontWeight="600" color="text.primary">
                        {mockData.mbaPrograms[program]}
                      </Typography>
                      <Typography variant="body1" fontWeight="600" color="text.secondary">
                        {programOrders.length} orders ({percentage.toFixed(1)}%)
                      </Typography>
                    </Box>
                    <LinearProgress 
                      variant="determinate" 
                      value={percentage} 
                      sx={{ 
                        height: 10, 
                        borderRadius: 5,
                        backgroundColor: '#f0f0f0',
                        '& .MuiLinearProgress-bar': {
                          backgroundColor: getVendorColor(selectedVendor),
                          borderRadius: 5,
                        }
                      }}
                    />
                  </Box>
                );
              })}
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card elevation={0} sx={{ background: 'white', borderRadius: 4, border: '1px solid #e0e0e0' }}>
            <CardContent sx={{ p: 4 }}>
              <Typography variant="h5" fontWeight="bold" gutterBottom color="text.primary">
                Popular Items
              </Typography>
              <Stack spacing={2}>
                {Object.entries(vendor.menu)
                  .map(([itemId, item]) => ({
                    ...item,
                    orderCount: vendorOrders.filter(order => order.itemName === item.name).length
                  }))
                  .sort((a, b) => b.orderCount - a.orderCount)
                  .slice(0, 5)
                  .map((item, index) => (
                    <Paper 
                      key={item.name} 
                      elevation={0}
                      sx={{ 
                        p: 2, 
                        border: '1px solid #e0e0e0',
                        borderRadius: 2,
                        display: 'flex', 
                        justifyContent: 'space-between', 
                        alignItems: 'center',
                        '&:hover': { backgroundColor: '#f8f9fa' }
                      }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Avatar sx={{ 
                          bgcolor: index < 3 ? getVendorColor(selectedVendor) : '#grey.400',
                          width: 32,
                          height: 32,
                          fontSize: '0.875rem',
                          fontWeight: 'bold'
                        }}>
                          #{index + 1}
                        </Avatar>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Typography variant="h6">{item.image}</Typography>
                          <Typography variant="body1" fontWeight="600">{item.name}</Typography>
                        </Box>
                      </Box>
                      <Chip 
                        label={`${item.orderCount} orders`} 
                        variant="outlined"
                        sx={{ 
                          borderColor: getVendorColor(selectedVendor),
                          color: getVendorColor(selectedVendor),
                          fontWeight: 600
                        }}
                      />
                    </Paper>
                  ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );

  return (
    <Box sx={{ minHeight: '100vh', pb: 6 }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Paper
          elevation={0}
          sx={{
            background: 'white',
            borderRadius: 4,
            p: 4,
            mb: 4,
            border: '1px solid #e0e0e0',
          }}
        >
          <Typography variant="h3" fontWeight="bold" color="text.primary" gutterBottom>
            Vendor Portal
          </Typography>
          <FormControl sx={{ minWidth: 250 }}>
            <InputLabel>Select Vendor</InputLabel>
            <Select
              value={selectedVendor}
              onChange={(e) => setSelectedVendor(e.target.value)}
              sx={{ borderRadius: 2 }}
            >
              {Object.entries(mockData.vendors).map(([id, vendor]) => (
                <MenuItem key={id} value={id}>{vendor.name}</MenuItem>
              ))}
            </Select>
          </FormControl>
        </Paper>

        {/* Navigation Tabs */}
        <Paper elevation={0} sx={{ mb: 4, borderRadius: 3, overflow: 'hidden', border: '1px solid #e0e0e0' }}>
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
            <Tab icon={<StoreIcon sx={{ fontSize: 28 }} />} label="Dashboard" />
            <Tab icon={<NotificationIcon sx={{ fontSize: 28 }} />} label="Orders" />
            <Tab icon={<RestaurantIcon sx={{ fontSize: 28 }} />} label="Menu" />
            <Tab icon={<TrendingIcon sx={{ fontSize: 28 }} />} label="Analytics" />
          </Tabs>
        </Paper>

        {/* Content */}
        <Box sx={{ mt: 4 }}>
          {activeTab === 0 && renderDashboard()}
          {activeTab === 1 && renderOrders()}
          {activeTab === 2 && renderMenu()}
          {activeTab === 3 && renderAnalytics()}
        </Box>

        {/* Edit Item Dialog */}
        <Dialog open={editDialog} onClose={() => setEditDialog(false)} maxWidth="sm" fullWidth>
          <DialogTitle sx={{ pb: 1 }}>
            <Typography variant="h5" fontWeight="bold">Edit Menu Item</Typography>
          </DialogTitle>
          <DialogContent sx={{ pt: 2 }}>
            <Alert severity="info" sx={{ mb: 3, borderRadius: 2 }}>
              This is a demo. In a real application, changes would be saved to the database.
            </Alert>
            {editingItem && (
              <Stack spacing={3}>
                <TextField
                  label="Item Name"
                  value={editingItem.name}
                  onChange={(e) => setEditingItem({...editingItem, name: e.target.value})}
                  fullWidth
                  variant="outlined"
                />
                <TextField
                  label="Price"
                  type="number"
                  value={editingItem.price}
                  onChange={(e) => setEditingItem({...editingItem, price: e.target.value})}
                  fullWidth
                  variant="outlined"
                />
                <TextField
                  label="Description"
                  value={editingItem.description}
                  onChange={(e) => setEditingItem({...editingItem, description: e.target.value})}
                  multiline
                  rows={3}
                  fullWidth
                  variant="outlined"
                />
              </Stack>
            )}
          </DialogContent>
          <DialogActions sx={{ p: 3, gap: 2 }}>
            <Button onClick={() => setEditDialog(false)} size="large">Cancel</Button>
            <Button variant="contained" onClick={() => setEditDialog(false)} size="large">
              Save Changes
            </Button>
          </DialogActions>
        </Dialog>

        {/* Add New Item Dialog */}
        <Dialog open={newItemDialog} onClose={() => setNewItemDialog(false)} maxWidth="sm" fullWidth>
          <DialogTitle sx={{ pb: 1 }}>
            <Typography variant="h5" fontWeight="bold">Add New Menu Item</Typography>
          </DialogTitle>
          <DialogContent sx={{ pt: 2 }}>
            <Stack spacing={3}>
              <TextField
                label="Item Name"
                value={newItem.name}
                onChange={(e) => setNewItem({...newItem, name: e.target.value})}
                fullWidth
                variant="outlined"
              />
              <TextField
                label="Price"
                type="number"
                value={newItem.price}
                onChange={(e) => setNewItem({...newItem, price: e.target.value})}
                fullWidth
                variant="outlined"
              />
              <TextField
                label="Category"
                value={newItem.category}
                onChange={(e) => setNewItem({...newItem, category: e.target.value})}
                fullWidth
                variant="outlined"
              />
              <TextField
                label="Description"
                value={newItem.description}
                onChange={(e) => setNewItem({...newItem, description: e.target.value})}
                multiline
                rows={3}
                fullWidth
                variant="outlined"
              />
            </Stack>
          </DialogContent>
          <DialogActions sx={{ p: 3, gap: 2 }}>
            <Button onClick={() => setNewItemDialog(false)} size="large">Cancel</Button>
            <Button variant="contained" onClick={handleAddNewItem} size="large">
              Add Item
            </Button>
          </DialogActions>
        </Dialog>

        {/* Snackbar */}
        <Snackbar
          open={snackbar.open}
          autoHideDuration={6000}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
        >
          <Alert severity={snackbar.severity} sx={{ fontWeight: 500 }}>
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Container>
    </Box>
  );
};

export default Vendor;