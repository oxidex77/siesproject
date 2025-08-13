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
    // In a real app, this would update the backend
    setSnackbar({
      open: true,
      message: 'New item would be added to menu',
      severity: 'info'
    });
    setNewItemDialog(false);
    setNewItem({ name: '', price: '', category: '', description: '', image: '🍛' });
  };

  const renderDashboard = () => (
    <Grid container spacing={3}>
      {/* Vendor Info Card */}
      <Grid item xs={12}>
        <Card sx={{ background: 'linear-gradient(135deg, #6a1b9a 0%, #9c27b0 100%)', color: 'white' }}>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
              <Avatar
                sx={{
                  width: 80,
                  height: 80,
                  backgroundColor: 'rgba(255,255,255,0.2)',
                  fontSize: '2rem',
                  fontWeight: 'bold'
                }}
              >
                {vendor.name.charAt(0)}
              </Avatar>
              <Box sx={{ flex: 1 }}>
                <Typography variant="h4" fontWeight="bold" gutterBottom>
                  {vendor.name}
                </Typography>
                {vendor.subtitle && (
                  <Typography variant="h6" sx={{ opacity: 0.9, mb: 1 }}>
                    {vendor.subtitle}
                  </Typography>
                )}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <StarIcon />
                    <Typography>{vendor.rating}/5.0</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <PhoneIcon />
                    <Typography>{vendor.contact}</Typography>
                  </Box>
                </Box>
                <Typography sx={{ opacity: 0.8 }}>
                  {vendor.description}
                </Typography>
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* Stats Cards */}
      <Grid item xs={12} sm={6} md={3}>
        <Card>
          <CardContent sx={{ textAlign: 'center' }}>
            <NotificationIcon sx={{ fontSize: 40, color: 'warning.main', mb: 1 }} />
            <Typography variant="h4" fontWeight="bold" color="warning.main">
              {stats.pendingCount}
            </Typography>
            <Typography color="text.secondary">Pending Orders</Typography>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} sm={6} md={3}>
        <Card>
          <CardContent sx={{ textAlign: 'center' }}>
            <TrendingIcon sx={{ fontSize: 40, color: 'primary.main', mb: 1 }} />
            <Typography variant="h4" fontWeight="bold" color="primary.main">
              {stats.todayOrders}
            </Typography>
            <Typography color="text.secondary">Today's Orders</Typography>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} sm={6} md={3}>
        <Card>
          <CardContent sx={{ textAlign: 'center' }}>
            <AnalyticsIcon sx={{ fontSize: 40, color: 'success.main', mb: 1 }} />
            <Typography variant="h4" fontWeight="bold" color="success.main">
              ₹{stats.todayRevenue}
            </Typography>
            <Typography color="text.secondary">Today's Revenue</Typography>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} sm={6} md={3}>
        <Card>
          <CardContent sx={{ textAlign: 'center' }}>
            <RestaurantIcon sx={{ fontSize: 40, color: 'secondary.main', mb: 1 }} />
            <Typography variant="h4" fontWeight="bold" color="secondary.main">
              ₹{stats.avgOrderValue}
            </Typography>
            <Typography color="text.secondary">Avg Order Value</Typography>
          </CardContent>
        </Card>
      </Grid>

      {/* Recent Orders */}
      <Grid item xs={12}>
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Recent Orders
            </Typography>
            {pendingOrders.length === 0 ? (
              <Alert severity="info">No pending orders at the moment.</Alert>
            ) : (
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Order ID</TableCell>
                      <TableCell>Item</TableCell>
                      <TableCell>Student</TableCell>
                      <TableCell>Amount</TableCell>
                      <TableCell>Time</TableCell>
                      <TableCell>Action</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {pendingOrders.slice(0, 5).map((order) => (
                      <TableRow key={order.id}>
                        <TableCell>{order.id}</TableCell>
                        <TableCell>{order.itemName}</TableCell>
                        <TableCell>
                          <Chip 
                            label={order.mbaProgram} 
                            size="small" 
                            color="primary" 
                            variant="outlined" 
                          />
                        </TableCell>
                        <TableCell>₹{order.price}</TableCell>
                        <TableCell>
                          {new Date(order.timestamp).toLocaleTimeString()}
                        </TableCell>
                        <TableCell>
                          <Button
                            variant="contained"
                            color="success"
                            size="small"
                            startIcon={<CheckIcon />}
                            onClick={() => handleStatusUpdate(order.id, 'ready')}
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
      </Grid>
    </Grid>
  );

  const renderOrders = () => (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h5" fontWeight="bold" color="white">
          Order Management
        </Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Chip 
            label={`${pendingOrders.length} Pending`} 
            color="warning" 
            icon={<ScheduleIcon />}
          />
          <Chip 
            label={`${completedOrders.length} Ready`} 
            color="success" 
            icon={<CheckIcon />}
          />
        </Box>
      </Box>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom color="warning.main">
                🔔 Pending Orders
              </Typography>
              {pendingOrders.length === 0 ? (
                <Typography color="text.secondary">No pending orders</Typography>
              ) : (
                pendingOrders.map((order) => (
                  <Box key={order.id} sx={{ 
                    p: 2, 
                    mb: 2, 
                    border: '1px solid #e0e0e0', 
                    borderRadius: 2,
                    '&:hover': { backgroundColor: 'rgba(255, 193, 7, 0.1)' }
                  }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                      <Typography variant="subtitle1" fontWeight="bold">
                        {order.itemName}
                      </Typography>
                      <Typography variant="h6" color="primary">
                        ₹{order.price}
                      </Typography>
                    </Box>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      Order ID: {order.id} • {order.mbaProgram} Student
                    </Typography>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      Ordered at: {new Date(order.timestamp).toLocaleString()}
                    </Typography>
                    <Box sx={{ mt: 2, display: 'flex', gap: 1 }}>
                      <Button
                        variant="contained"
                        color="success"
                        size="small"
                        startIcon={<CheckIcon />}
                        onClick={() => handleStatusUpdate(order.id, 'ready')}
                        fullWidth
                      >
                        Mark as Ready
                      </Button>
                    </Box>
                  </Box>
                ))
              )}
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom color="success.main">
                ✅ Ready for Pickup
              </Typography>
              {completedOrders.length === 0 ? (
                <Typography color="text.secondary">No orders ready for pickup</Typography>
              ) : (
                completedOrders.map((order) => (
                  <Box key={order.id} sx={{ 
                    p: 2, 
                    mb: 2, 
                    border: '1px solid #e0e0e0', 
                    borderRadius: 2,
                    backgroundColor: 'rgba(76, 175, 80, 0.05)'
                  }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                      <Typography variant="subtitle1" fontWeight="bold">
                        {order.itemName}
                      </Typography>
                      <Typography variant="h6" color="primary">
                        ₹{order.price}
                      </Typography>
                    </Box>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      Order ID: {order.id} • {order.mbaProgram} Student
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Ready since: {new Date(order.timestamp).toLocaleString()}
                    </Typography>
                    <Chip 
                      label="Ready for Pickup" 
                      color="success" 
                      size="small" 
                      sx={{ mt: 1 }}
                    />
                  </Box>
                ))
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );

  const renderMenu = () => (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h5" fontWeight="bold" color="white">
          Menu Management
        </Typography>
        <Button
          variant="contained"
          color="secondary"
          startIcon={<AddIcon />}
          onClick={() => setNewItemDialog(true)}
        >
          Add New Item
        </Button>
      </Box>

      <Grid container spacing={3}>
        {Object.entries(vendor.menu).map(([itemId, item]) => (
          <Grid item xs={12} sm={6} md={4} key={itemId}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Typography variant="h6">{item.image}</Typography>
                    <Typography variant="h6" fontWeight="bold">
                      {item.name}
                    </Typography>
                  </Box>
                  <IconButton
                    size="small"
                    onClick={() => handleEditItem(itemId, item)}
                  >
                    <EditIcon />
                  </IconButton>
                </Box>
                
                <Typography variant="body2" color="text.secondary" paragraph>
                  {item.description}
                </Typography>
                
                <Box sx={{ display: 'flex', justify: 'space-between', alignItems: 'center', mb: 2 }}>
                  <Typography variant="h6" fontWeight="bold" color="primary">
                    ₹{item.price}
                  </Typography>
                  <Chip label={item.category} size="small" variant="outlined" />
                </Box>

                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                  {item.isPopular && (
                    <Chip label="Popular" size="small" color="secondary" />
                  )}
                  {item.isSpecial && (
                    <Chip label="Special" size="small" color="success" />
                  )}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );

  const renderAnalytics = () => (
    <Box>
      <Typography variant="h5" fontWeight="bold" color="white" gutterBottom>
        Analytics & Insights
      </Typography>
      
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Order Distribution by Program
              </Typography>
              {['core', 'pharma', 'biotech'].map(program => {
                const programOrders = vendorOrders.filter(order => order.mbaProgram === program);
                const percentage = vendorOrders.length > 0 ? (programOrders.length / vendorOrders.length) * 100 : 0;
                
                return (
                  <Box key={program} sx={{ mb: 2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2">
                        {mockData.mbaPrograms[program]}
                      </Typography>
                      <Typography variant="body2">
                        {programOrders.length} orders ({percentage.toFixed(1)}%)
                      </Typography>
                    </Box>
                    <LinearProgress 
                      variant="determinate" 
                      value={percentage} 
                      sx={{ height: 8, borderRadius: 4 }}
                    />
                  </Box>
                );
              })}
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Popular Items
              </Typography>
              {Object.entries(vendor.menu)
                .map(([itemId, item]) => ({
                  ...item,
                  orderCount: vendorOrders.filter(order => order.itemName === item.name).length
                }))
                .sort((a, b) => b.orderCount - a.orderCount)
                .slice(0, 5)
                .map((item, index) => (
                  <Box key={item.name} sx={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    py: 1,
                    borderBottom: index < 4 ? '1px solid #eee' : 'none'
                  }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Typography>{item.image}</Typography>
                      <Typography variant="body2">{item.name}</Typography>
                    </Box>
                    <Chip 
                      label={`${item.orderCount} orders`} 
                      size="small" 
                      color="primary" 
                      variant="outlined"
                    />
                  </Box>
                ))}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );

  return (
    <Container maxWidth="lg">
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight="bold" color="white" gutterBottom>
          Vendor Portal
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', mb: 3 }}>
          <FormControl sx={{ minWidth: 200 }}>
            <InputLabel sx={{ color: 'white' }}>Select Vendor</InputLabel>
            <Select
              value={selectedVendor}
              onChange={(e) => setSelectedVendor(e.target.value)}
              sx={{
                color: 'white',
                '.MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(255,255,255,0.3)' },
                '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(255,255,255,0.5)' },
                '.MuiSvgIcon-root': { color: 'white' }
              }}
            >
              {Object.entries(mockData.vendors).map(([id, vendor]) => (
                <MenuItem key={id} value={id}>{vendor.name}</MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
      </Box>

      {/* Navigation Tabs */}
      <Card sx={{ mb: 3 }}>
        <Tabs
          value={activeTab}
          onChange={handleTabChange}
          variant="fullWidth"
          sx={{
            '& .MuiTab-root': {
              py: 2,
              fontSize: '1rem',
              fontWeight: 500,
            }
          }}
        >
          <Tab icon={<StoreIcon />} label="Dashboard" />
          <Tab icon={<NotificationIcon />} label="Orders" />
          <Tab icon={<RestaurantIcon />} label="Menu" />
          <Tab icon={<TrendingIcon />} label="Analytics" />
        </Tabs>
      </Card>

      {/* Content */}
      <Box sx={{ mt: 3 }}>
        {activeTab === 0 && renderDashboard()}
        {activeTab === 1 && renderOrders()}
        {activeTab === 2 && renderMenu()}
        {activeTab === 3 && renderAnalytics()}
      </Box>

      {/* Edit Item Dialog */}
      <Dialog open={editDialog} onClose={() => setEditDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Edit Menu Item</DialogTitle>
        <DialogContent>
          <Alert severity="info" sx={{ mb: 2 }}>
            This is a demo. In a real application, changes would be saved to the database.
          </Alert>
          {editingItem && (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
              <TextField
                label="Item Name"
                value={editingItem.name}
                onChange={(e) => setEditingItem({...editingItem, name: e.target.value})}
                fullWidth
              />
              <TextField
                label="Price"
                type="number"
                value={editingItem.price}
                onChange={(e) => setEditingItem({...editingItem, price: e.target.value})}
                fullWidth
              />
              <TextField
                label="Description"
                value={editingItem.description}
                onChange={(e) => setEditingItem({...editingItem, description: e.target.value})}
                multiline
                rows={3}
                fullWidth
              />
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditDialog(false)}>Cancel</Button>
          <Button variant="contained" onClick={() => setEditDialog(false)}>
            Save Changes
          </Button>
        </DialogActions>
      </Dialog>

      {/* Add New Item Dialog */}
      <Dialog open={newItemDialog} onClose={() => setNewItemDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Add New Menu Item</DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
            <TextField
              label="Item Name"
              value={newItem.name}
              onChange={(e) => setNewItem({...newItem, name: e.target.value})}
              fullWidth
            />
            <TextField
              label="Price"
              type="number"
              value={newItem.price}
              onChange={(e) => setNewItem({...newItem, price: e.target.value})}
              fullWidth
            />
            <TextField
              label="Category"
              value={newItem.category}
              onChange={(e) => setNewItem({...newItem, category: e.target.value})}
              fullWidth
            />
            <TextField
              label="Description"
              value={newItem.description}
              onChange={(e) => setNewItem({...newItem, description: e.target.value})}
              multiline
              rows={3}
              fullWidth
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setNewItemDialog(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleAddNewItem}>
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
        <Alert severity={snackbar.severity}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default Vendor;