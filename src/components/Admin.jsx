import React, { useState } from 'react';
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  LinearProgress,
  Tab,
  Tabs,
  Alert,
  Avatar,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  IconButton,
  Tooltip,
} from '@mui/material';
import {
  AdminPanelSettings as AdminIcon,
  TrendingUp as TrendingIcon,
  Restaurant as RestaurantIcon,
  School as SchoolIcon,
  MonetizationOn as MoneyIcon,
  Timeline as TimelineIcon,
  PieChart as PieChartIcon,
  Download as DownloadIcon,
  Visibility as ViewIcon,
  Store as StoreIcon,
  Assessment as AssessmentIcon,
  CalendarToday as CalendarIcon,
  AccessTime as TimeIcon,
  People as PeopleIcon,
} from '@mui/icons-material';
import mockData from '../data/mockData';

const Admin = ({ orders }) => {
  const [activeTab, setActiveTab] = useState(0);
  const [selectedVendor, setSelectedVendor] = useState('all');
  const [timeRange, setTimeRange] = useState('week');
  const [vendorDetailDialog, setVendorDetailDialog] = useState(false);
  const [selectedVendorDetail, setSelectedVendorDetail] = useState(null);

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  // Calculate analytics
  const getAnalytics = () => {
    const totalRevenue = orders.reduce((sum, order) => sum + order.price, 0);
    const avgOrderValue = orders.length > 0 ? Math.round(totalRevenue / orders.length) : 0;
    
    // Orders by vendor
    const vendorStats = Object.values(mockData.vendors).map(vendor => {
      const vendorOrders = orders.filter(order => order.vendorId === vendor.id);
      const vendorRevenue = vendorOrders.reduce((sum, order) => sum + order.price, 0);
      const percentage = totalRevenue > 0 ? (vendorRevenue / totalRevenue) * 100 : 0;
      
      return {
        ...vendor,
        orderCount: vendorOrders.length,
        revenue: vendorRevenue,
        percentage: percentage,
        avgOrderValue: vendorOrders.length > 0 ? Math.round(vendorRevenue / vendorOrders.length) : 0
      };
    }).sort((a, b) => b.revenue - a.revenue);

    // Orders by MBA program
    const programStats = Object.entries(mockData.mbaPrograms).map(([key, label]) => {
      const programOrders = orders.filter(order => order.mbaProgram === key);
      const percentage = orders.length > 0 ? (programOrders.length / orders.length) * 100 : 0;
      
      return {
        program: key,
        label,
        orderCount: programOrders.length,
        percentage
      };
    }).sort((a, b) => b.orderCount - a.orderCount);

    // Popular items across all vendors
    const itemStats = {};
    orders.forEach(order => {
      if (itemStats[order.itemName]) {
        itemStats[order.itemName].count += 1;
        itemStats[order.itemName].revenue += order.price;
      } else {
        itemStats[order.itemName] = {
          name: order.itemName,
          count: 1,
          revenue: order.price,
          vendors: [order.vendorName]
        };
      }
    });

    const popularItems = Object.values(itemStats)
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);

    // Time-based analytics
    const today = new Date();
    const todayOrders = orders.filter(order => 
      new Date(order.timestamp).toDateString() === today.toDateString()
    );
    const todayRevenue = todayOrders.reduce((sum, order) => sum + order.price, 0);

    // Payment method distribution
    const paymentStats = {
      monthly: orders.filter(order => order.paymentMethod === 'monthly').length,
      spot: orders.filter(order => order.paymentMethod === 'spot').length
    };

    return {
      totalOrders: orders.length,
      totalRevenue,
      avgOrderValue,
      todayOrders: todayOrders.length,
      todayRevenue,
      vendorStats,
      programStats,
      popularItems,
      paymentStats,
      activeVendors: Object.keys(mockData.vendors).length
    };
  };

  const analytics = getAnalytics();

  const handleExportData = () => {
    // In a real application, this would generate and download a CSV/Excel file
    const csvContent = [
      ['Order ID', 'Vendor', 'Item', 'Price', 'Student Program', 'Payment Method', 'Status', 'Timestamp'],
      ...orders.map(order => [
        order.id,
        order.vendorName,
        order.itemName,
        order.price,
        order.mbaProgram,
        order.paymentMethod,
        order.status,
        new Date(order.timestamp).toLocaleString()
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sies-orders-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const handleVendorDetail = (vendor) => {
    setSelectedVendorDetail(vendor);
    setVendorDetailDialog(true);
  };

  const renderDashboard = () => (
    <Grid container spacing={3}>
      {/* Summary Cards */}
      <Grid item xs={12} sm={6} lg={3}>
        <Card sx={{ 
          background: 'linear-gradient(135deg, #6a1b9a 0%, #9c27b0 100%)',
          color: 'white'
        }}>
          <CardContent sx={{ textAlign: 'center' }}>
            <RestaurantIcon sx={{ fontSize: 48, mb: 2 }} />
            <Typography variant="h4" fontWeight="bold">
              {analytics.totalOrders}
            </Typography>
            <Typography variant="body1">
              Total Orders
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.8, mt: 1 }}>
              {analytics.todayOrders} today
            </Typography>
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12} sm={6} lg={3}>
        <Card sx={{ 
          background: 'linear-gradient(135deg, #ff8f00 0%, #ffab40 100%)',
          color: 'white'
        }}>
          <CardContent sx={{ textAlign: 'center' }}>
            <MoneyIcon sx={{ fontSize: 48, mb: 2 }} />
            <Typography variant="h4" fontWeight="bold">
              ₹{analytics.totalRevenue.toLocaleString()}
            </Typography>
            <Typography variant="body1">
              Total Revenue
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.8, mt: 1 }}>
              ₹{analytics.todayRevenue} today
            </Typography>
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12} sm={6} lg={3}>
        <Card sx={{ 
          background: 'linear-gradient(135deg, #4caf50 0%, #66bb6a 100%)',
          color: 'white'
        }}>
          <CardContent sx={{ textAlign: 'center' }}>
            <StoreIcon sx={{ fontSize: 48, mb: 2 }} />
            <Typography variant="h4" fontWeight="bold">
              {analytics.activeVendors}
            </Typography>
            <Typography variant="body1">
              Active Vendors
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.8, mt: 1 }}>
              All operational
            </Typography>
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12} sm={6} lg={3}>
        <Card sx={{ 
          background: 'linear-gradient(135deg, #2196f3 0%, #42a5f5 100%)',
          color: 'white'
        }}>
          <CardContent sx={{ textAlign: 'center' }}>
            <TrendingIcon sx={{ fontSize: 48, mb: 2 }} />
            <Typography variant="h4" fontWeight="bold">
              ₹{analytics.avgOrderValue}
            </Typography>
            <Typography variant="body1">
              Avg Order Value
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.8, mt: 1 }}>
              +12% this week
            </Typography>
          </CardContent>
        </Card>
      </Grid>

      {/* Top Vendors */}
      <Grid item xs={12} lg={8}>
        <Card>
          <CardContent>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Typography variant="h6" fontWeight="bold">
                Top Performing Vendors
              </Typography>
              <Button
                variant="outlined"
                startIcon={<DownloadIcon />}
                onClick={handleExportData}
                size="small"
              >
                Export Data
              </Button>
            </Box>
            
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Vendor</TableCell>
                    <TableCell align="center">Orders</TableCell>
                    <TableCell align="center">Revenue</TableCell>
                    <TableCell align="center">Share</TableCell>
                    <TableCell align="center">Avg Order</TableCell>
                    <TableCell align="center">Action</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {analytics.vendorStats.map((vendor, index) => (
                    <TableRow key={vendor.id} sx={{ '&:hover': { backgroundColor: 'rgba(0,0,0,0.04)' } }}>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <Avatar sx={{ 
                            bgcolor: index === 0 ? 'gold' : index === 1 ? 'silver' : '#cd7f32',
                            color: 'white',
                            width: 32,
                            height: 32,
                            fontSize: '0.875rem'
                          }}>
                            #{index + 1}
                          </Avatar>
                          <Box>
                            <Typography variant="subtitle2" fontWeight="bold">
                              {vendor.name}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              Rating: {vendor.rating}/5.0
                            </Typography>
                          </Box>
                        </Box>
                      </TableCell>
                      <TableCell align="center">
                        <Typography variant="body2" fontWeight="bold">
                          {vendor.orderCount}
                        </Typography>
                      </TableCell>
                      <TableCell align="center">
                        <Typography variant="body2" fontWeight="bold">
                          ₹{vendor.revenue.toLocaleString()}
                        </Typography>
                      </TableCell>
                      <TableCell align="center">
                        <Box sx={{ width: '100%' }}>
                          <Typography variant="body2" gutterBottom>
                            {vendor.percentage.toFixed(1)}%
                          </Typography>
                          <LinearProgress 
                            variant="determinate" 
                            value={vendor.percentage} 
                            sx={{ height: 6, borderRadius: 3 }}
                          />
                        </Box>
                      </TableCell>
                      <TableCell align="center">
                        <Typography variant="body2">
                          ₹{vendor.avgOrderValue}
                        </Typography>
                      </TableCell>
                      <TableCell align="center">
                        <Tooltip title="View Details">
                          <IconButton 
                            size="small"
                            onClick={() => handleVendorDetail(vendor)}
                          >
                            <ViewIcon />
                          </IconButton>
                        </Tooltip>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>
      </Grid>

      {/* MBA Program Distribution */}
      <Grid item xs={12} lg={4}>
        <Card sx={{ height: '100%' }}>
          <CardContent>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Orders by MBA Program
            </Typography>
            
            {analytics.programStats.map((program, index) => (
              <Box key={program.program} sx={{ mb: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                  <Typography variant="body2" fontWeight="500">
                    {program.label}
                  </Typography>
                  <Box sx={{ textAlign: 'right' }}>
                    <Typography variant="body2" fontWeight="bold">
                      {program.orderCount} orders
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {program.percentage.toFixed(1)}%
                    </Typography>
                  </Box>
                </Box>
                <LinearProgress 
                  variant="determinate" 
                  value={program.percentage} 
                  sx={{ 
                    height: 8, 
                    borderRadius: 4,
                    bgcolor: 'grey.200',
                    '& .MuiLinearProgress-bar': {
                      bgcolor: index === 0 ? 'primary.main' : index === 1 ? 'secondary.main' : 'success.main'
                    }
                  }}
                />
              </Box>
            ))}

            <Divider sx={{ my: 2 }} />
            
            <Typography variant="subtitle2" gutterBottom>
              Payment Method Distribution
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
              <Chip 
                label={`Monthly: ${analytics.paymentStats.monthly}`}
                color="primary"
                size="small"
              />
              <Chip 
                label={`On-spot: ${analytics.paymentStats.spot}`}
                color="secondary"
                size="small"
              />
            </Box>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );

  const renderAnalytics = () => (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h5" fontWeight="bold" color="white">
          Detailed Analytics
        </Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <FormControl size="small" sx={{ minWidth: 120 }}>
            <InputLabel sx={{ color: 'white' }}>Time Range</InputLabel>
            <Select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              sx={{
                color: 'white',
                '.MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(255,255,255,0.3)' },
                '.MuiSvgIcon-root': { color: 'white' }
              }}
            >
              <MenuItem value="day">Today</MenuItem>
              <MenuItem value="week">This Week</MenuItem>
              <MenuItem value="month">This Month</MenuItem>
              <MenuItem value="all">All Time</MenuItem>
            </Select>
          </FormControl>
        </Box>
      </Box>

      <Grid container spacing={3}>
        {/* Popular Items */}
        <Grid item xs={12} lg={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                🔥 Most Popular Items
              </Typography>
              <List>
                {analytics.popularItems.slice(0, 8).map((item, index) => (
                  <ListItem key={item.name} sx={{ px: 0 }}>
                    <ListItemAvatar>
                      <Avatar sx={{ 
                        bgcolor: index < 3 ? 'primary.main' : 'grey.400',
                        width: 32,
                        height: 32,
                        fontSize: '0.875rem'
                      }}>
                        #{index + 1}
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={
                        <Typography variant="body2" fontWeight="bold">
                          {item.name}
                        </Typography>
                      }
                      secondary={
                        <Box sx={{ display: 'flex', gap: 2, mt: 0.5 }}>
                          <Chip 
                            label={`${item.count} orders`} 
                            size="small" 
                            color="primary" 
                            variant="outlined"
                          />
                          <Chip 
                            label={`₹${item.revenue}`} 
                            size="small" 
                            color="secondary" 
                            variant="outlined"
                          />
                        </Box>
                      }
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Peak Hours Analysis */}
        <Grid item xs={12} lg={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                📊 Peak Hours & Trends
              </Typography>
              
              <Box sx={{ mb: 3 }}>
                <Typography variant="subtitle2" gutterBottom>
                  Peak Ordering Time
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                  <TimeIcon color="primary" />
                  <Typography variant="h6" color="primary">
                    12:30 PM - 1:30 PM
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary">
                  Highest order volume during lunch hours
                </Typography>
              </Box>

              <Box sx={{ mb: 3 }}>
                <Typography variant="subtitle2" gutterBottom>
                  Busiest Day
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                  <CalendarIcon color="secondary" />
                  <Typography variant="h6" color="secondary">
                    Wednesday
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary">
                  Mid-week shows highest ordering activity
                </Typography>
              </Box>

              <Box sx={{ mb: 3 }}>
                <Typography variant="subtitle2" gutterBottom>
                  Average Preparation Time
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                  <AssessmentIcon color="success" />
                  <Typography variant="h6" color="success.main">
                    18 minutes
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary">
                  Efficient service across all vendors
                </Typography>
              </Box>

              <Alert severity="info" sx={{ mt: 2 }}>
                Consider promoting early bird discounts for 11:30 AM - 12:00 PM to distribute load
              </Alert>
            </CardContent>
          </Card>
        </Grid>

        {/* Revenue Trends */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                📈 Key Performance Indicators
              </Typography>
              
              <Grid container spacing={3}>
                <Grid item xs={12} sm={6} md={3}>
                  <Box sx={{ textAlign: 'center', p: 2, border: '1px solid #e0e0e0', borderRadius: 2 }}>
                    <PeopleIcon sx={{ fontSize: 40, color: 'primary.main', mb: 1 }} />
                    <Typography variant="h5" fontWeight="bold">
                      {analytics.totalOrders}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Total Orders Served
                    </Typography>
                  </Box>
                </Grid>
                
                <Grid item xs={12} sm={6} md={3}>
                  <Box sx={{ textAlign: 'center', p: 2, border: '1px solid #e0e0e0', borderRadius: 2 }}>
                    <TimelineIcon sx={{ fontSize: 40, color: 'success.main', mb: 1 }} />
                    <Typography variant="h5" fontWeight="bold">
                      94.2%
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Customer Satisfaction
                    </Typography>
                  </Box>
                </Grid>
                
                <Grid item xs={12} sm={6} md={3}>
                  <Box sx={{ textAlign: 'center', p: 2, border: '1px solid #e0e0e0', borderRadius: 2 }}>
                    <PieChartIcon sx={{ fontSize: 40, color: 'secondary.main', mb: 1 }} />
                    <Typography variant="h5" fontWeight="bold">
                      87%
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Repeat Customers
                    </Typography>
                  </Box>
                </Grid>
                
                <Grid item xs={12} sm={6} md={3}>
                  <Box sx={{ textAlign: 'center', p: 2, border: '1px solid #e0e0e0', borderRadius: 2 }}>
                    <RestaurantIcon sx={{ fontSize: 40, color: 'warning.main', mb: 1 }} />
                    <Typography variant="h5" fontWeight="bold">
                      2.3
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Items per Order
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );

  const renderVendorManagement = () => (
    <Box>
      <Typography variant="h5" fontWeight="bold" color="white" gutterBottom>
        Vendor Management
      </Typography>
      
      <Grid container spacing={3}>
        {analytics.vendorStats.map((vendor) => (
          <Grid item xs={12} md={6} lg={4} key={vendor.id}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                  <Avatar sx={{ bgcolor: 'primary.main', width: 48, height: 48 }}>
                    {vendor.name.charAt(0)}
                  </Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="h6" fontWeight="bold">
                      {vendor.name}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Typography variant="body2" color="text.secondary">
                        Rating: {vendor.rating}/5.0
                      </Typography>
                      <Chip 
                        label="Active" 
                        size="small" 
                        color="success" 
                        variant="outlined"
                      />
                    </Box>
                  </Box>
                </Box>

                <Typography variant="body2" color="text.secondary" paragraph>
                  {vendor.description}
                </Typography>

                <Box sx={{ mb: 2 }}>
                  <Typography variant="body2" color="text.secondary">
                    Contact: {vendor.contact}
                  </Typography>
                </Box>

                <Divider sx={{ my: 2 }} />

                <Grid container spacing={2} sx={{ mb: 2 }}>
                  <Grid item xs={6}>
                    <Typography variant="body2" color="text.secondary">
                      Orders
                    </Typography>
                    <Typography variant="h6" fontWeight="bold">
                      {vendor.orderCount}
                    </Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="body2" color="text.secondary">
                      Revenue
                    </Typography>
                    <Typography variant="h6" fontWeight="bold">
                      ₹{vendor.revenue.toLocaleString()}
                    </Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="body2" color="text.secondary">
                      Market Share
                    </Typography>
                    <Typography variant="h6" fontWeight="bold">
                      {vendor.percentage.toFixed(1)}%
                    </Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="body2" color="text.secondary">
                      Avg Order
                    </Typography>
                    <Typography variant="h6" fontWeight="bold">
                      ₹{vendor.avgOrderValue}
                    </Typography>
                  </Grid>
                </Grid>

                <Button
                  variant="outlined"
                  fullWidth
                  onClick={() => handleVendorDetail(vendor)}
                  startIcon={<ViewIcon />}
                >
                  View Details
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );

  return (
    <Container maxWidth="lg">
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight="bold" color="white" gutterBottom>
          Admin Dashboard
        </Typography>
        <Typography variant="body1" color="rgba(255,255,255,0.8)" paragraph>
          Analytics and vendor management for SIES campus food services
        </Typography>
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
          <Tab icon={<AdminIcon />} label="Overview" />
          <Tab icon={<AssessmentIcon />} label="Analytics" />
          <Tab icon={<StoreIcon />} label="Vendors" />
        </Tabs>
      </Card>

      {/* Content */}
      <Box sx={{ mt: 3 }}>
        {activeTab === 0 && renderDashboard()}
        {activeTab === 1 && renderAnalytics()}
        {activeTab === 2 && renderVendorManagement()}
      </Box>

      {/* Vendor Detail Dialog */}
      <Dialog 
        open={vendorDetailDialog} 
        onClose={() => setVendorDetailDialog(false)} 
        maxWidth="md" 
        fullWidth
      >
        <DialogTitle>
          <Typography variant="h6">
            {selectedVendorDetail?.name} - Detailed Analytics
          </Typography>
        </DialogTitle>
        <DialogContent>
          {selectedVendorDetail && (
            <Box>
              <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  <Card variant="outlined">
                    <CardContent sx={{ textAlign: 'center' }}>
                      <Typography variant="h4" color="primary" fontWeight="bold">
                        {selectedVendorDetail.orderCount}
                      </Typography>
                      <Typography color="text.secondary">Total Orders</Typography>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Card variant="outlined">
                    <CardContent sx={{ textAlign: 'center' }}>
                      <Typography variant="h4" color="secondary" fontWeight="bold">
                        ₹{selectedVendorDetail.revenue.toLocaleString()}
                      </Typography>
                      <Typography color="text.secondary">Total Revenue</Typography>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>

              <Typography variant="h6" sx={{ mt: 3, mb: 2 }}>
                Menu Performance
              </Typography>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Item</TableCell>
                    <TableCell align="center">Price</TableCell>
                    <TableCell align="center">Category</TableCell>
                    <TableCell align="center">Status</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {Object.entries(selectedVendorDetail.menu || {}).slice(0, 5).map(([itemId, item]) => (
                    <TableRow key={itemId}>
                      <TableCell>{item.name}</TableCell>
                      <TableCell align="center">₹{item.price}</TableCell>
                      <TableCell align="center">
                        <Chip label={item.category} size="small" variant="outlined" />
                      </TableCell>
                      <TableCell align="center">
                        {item.isPopular && <Chip label="Popular" size="small" color="secondary" />}
                        {item.isSpecial && <Chip label="Special" size="small" color="success" />}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setVendorDetailDialog(false)}>Close</Button>
          <Button variant="contained" onClick={handleExportData}>
            Export Vendor Data
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default Admin;