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
  Stack,
  Badge,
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
  Star as StarIcon,
  EmojiEvents as TrophyIcon,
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
    <Box>
      {/* Summary Cards */}
      <Grid container spacing={4} sx={{ mb: 6 }}>
        <Grid item xs={12} sm={6} lg={3}>
          <Card
            elevation={0}
            sx={{
              background: 'white',
              borderRadius: 4,
              border: '2px solid #6a1b9a20',
              position: 'relative',
              overflow: 'hidden',
              transition: 'all 0.3s ease',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: '0 15px 35px rgba(106, 27, 154, 0.2)',
                borderColor: '#6a1b9a',
              },
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: 6,
                background: 'linear-gradient(90deg, #6a1b9a, #9c27b0)',
              }
            }}
          >
            <CardContent sx={{ textAlign: 'center', pt: 4 }}>
              <Box
                sx={{
                  width: 80,
                  height: 80,
                  borderRadius: '50%',
                  backgroundColor: '#f3e5f5',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mx: 'auto',
                  mb: 3,
                }}
              >
                <RestaurantIcon sx={{ fontSize: 40, color: '#6a1b9a' }} />
              </Box>
              <Typography variant="h3" fontWeight="bold" color="#6a1b9a" gutterBottom>
                {analytics.totalOrders}
              </Typography>
              <Typography variant="h6" color="text.secondary" fontWeight="600" gutterBottom>
                Total Orders
              </Typography>
              <Typography variant="body2" sx={{ color: '#6a1b9a', fontWeight: 600 }}>
                {analytics.todayOrders} today
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} lg={3}>
          <Card
            elevation={0}
            sx={{
              background: 'white',
              borderRadius: 4,
              border: '2px solid #ff8f0020',
              position: 'relative',
              overflow: 'hidden',
              transition: 'all 0.3s ease',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: '0 15px 35px rgba(255, 143, 0, 0.2)',
                borderColor: '#ff8f00',
              },
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: 6,
                background: 'linear-gradient(90deg, #ff8f00, #ffab40)',
              }
            }}
          >
            <CardContent sx={{ textAlign: 'center', pt: 4 }}>
              <Box
                sx={{
                  width: 80,
                  height: 80,
                  borderRadius: '50%',
                  backgroundColor: '#fff8e1',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mx: 'auto',
                  mb: 3,
                }}
              >
                <MoneyIcon sx={{ fontSize: 40, color: '#ff8f00' }} />
              </Box>
              <Typography variant="h3" fontWeight="bold" color="#ff8f00" gutterBottom>
                ₹{analytics.totalRevenue.toLocaleString()}
              </Typography>
              <Typography variant="h6" color="text.secondary" fontWeight="600" gutterBottom>
                Total Revenue
              </Typography>
              <Typography variant="body2" sx={{ color: '#ff8f00', fontWeight: 600 }}>
                ₹{analytics.todayRevenue} today
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} lg={3}>
          <Card
            elevation={0}
            sx={{
              background: 'white',
              borderRadius: 4,
              border: '2px solid #4caf5020',
              position: 'relative',
              overflow: 'hidden',
              transition: 'all 0.3s ease',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: '0 15px 35px rgba(76, 175, 80, 0.2)',
                borderColor: '#4caf50',
              },
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: 6,
                background: 'linear-gradient(90deg, #4caf50, #66bb6a)',
              }
            }}
          >
            <CardContent sx={{ textAlign: 'center', pt: 4 }}>
              <Box
                sx={{
                  width: 80,
                  height: 80,
                  borderRadius: '50%',
                  backgroundColor: '#e8f5e8',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mx: 'auto',
                  mb: 3,
                }}
              >
                <StoreIcon sx={{ fontSize: 40, color: '#4caf50' }} />
              </Box>
              <Typography variant="h3" fontWeight="bold" color="#4caf50" gutterBottom>
                {analytics.activeVendors}
              </Typography>
              <Typography variant="h6" color="text.secondary" fontWeight="600" gutterBottom>
                Active Vendors
              </Typography>
              <Typography variant="body2" sx={{ color: '#4caf50', fontWeight: 600 }}>
                All operational
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} lg={3}>
          <Card
            elevation={0}
            sx={{
              background: 'white',
              borderRadius: 4,
              border: '2px solid #2196f320',
              position: 'relative',
              overflow: 'hidden',
              transition: 'all 0.3s ease',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: '0 15px 35px rgba(33, 150, 243, 0.2)',
                borderColor: '#2196f3',
              },
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: 6,
                background: 'linear-gradient(90deg, #2196f3, #42a5f5)',
              }
            }}
          >
            <CardContent sx={{ textAlign: 'center', pt: 4 }}>
              <Box
                sx={{
                  width: 80,
                  height: 80,
                  borderRadius: '50%',
                  backgroundColor: '#e3f2fd',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mx: 'auto',
                  mb: 3,
                }}
              >
                <TrendingIcon sx={{ fontSize: 40, color: '#2196f3' }} />
              </Box>
              <Typography variant="h3" fontWeight="bold" color="#2196f3" gutterBottom>
                ₹{analytics.avgOrderValue}
              </Typography>
              <Typography variant="h6" color="text.secondary" fontWeight="600" gutterBottom>
                Avg Order Value
              </Typography>
              <Typography variant="body2" sx={{ color: '#2196f3', fontWeight: 600 }}>
                +12% this week
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Top Vendors and Program Stats */}
      <Grid container spacing={4}>
        <Grid item xs={12} lg={8}>
          <Card elevation={0} sx={{ background: 'white', borderRadius: 4, border: '1px solid #e0e0e0' }}>
            <CardContent sx={{ p: 4 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                <Typography variant="h5" fontWeight="bold" color="text.primary">
                  🏆 Top Performing Vendors
                </Typography>
                <Button
                  variant="outlined"
                  startIcon={<DownloadIcon />}
                  onClick={handleExportData}
                  sx={{ fontWeight: 600, borderRadius: 2 }}
                >
                  Export Data
                </Button>
              </Box>
              
              <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid #e0e0e0', borderRadius: 3 }}>
                <Table>
                  <TableHead>
                    <TableRow sx={{ backgroundColor: '#f8f9fa' }}>
                      <TableCell sx={{ fontWeight: 600, fontSize: '1rem' }}>Vendor</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 600, fontSize: '1rem' }}>Orders</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 600, fontSize: '1rem' }}>Revenue</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 600, fontSize: '1rem' }}>Share</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 600, fontSize: '1rem' }}>Avg Order</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 600, fontSize: '1rem' }}>Action</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {analytics.vendorStats.map((vendor, index) => (
                      <TableRow key={vendor.id} sx={{ '&:hover': { backgroundColor: '#f8f9fa' } }}>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                            <Avatar sx={{ 
                              bgcolor: index === 0 ? '#ffd700' : index === 1 ? '#c0c0c0' : '#cd7f32',
                              color: 'white',
                              width: 40,
                              height: 40,
                              fontWeight: 'bold'
                            }}>
                              <TrophyIcon />
                            </Avatar>
                            <Box>
                              <Typography variant="subtitle1" fontWeight="bold" color="text.primary">
                                {vendor.name}
                              </Typography>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <StarIcon sx={{ fontSize: 16, color: '#ffa726' }} />
                                <Typography variant="body2" color="text.secondary">
                                  {vendor.rating}/5.0
                                </Typography>
                              </Box>
                            </Box>
                          </Box>
                        </TableCell>
                        <TableCell align="center">
                          <Typography variant="h6" fontWeight="bold" color="text.primary">
                            {vendor.orderCount}
                          </Typography>
                        </TableCell>
                        <TableCell align="center">
                          <Typography variant="h6" fontWeight="bold" color="#4caf50">
                            ₹{vendor.revenue.toLocaleString()}
                          </Typography>
                        </TableCell>
                        <TableCell align="center">
                          <Box sx={{ width: '100%' }}>
                            <Typography variant="body1" fontWeight="bold" gutterBottom>
                              {vendor.percentage.toFixed(1)}%
                            </Typography>
                            <LinearProgress 
                              variant="determinate" 
                              value={vendor.percentage} 
                              sx={{ 
                                height: 8, 
                                borderRadius: 4,
                                backgroundColor: '#f0f0f0',
                                '& .MuiLinearProgress-bar': {
                                  backgroundColor: index === 0 ? '#6a1b9a' : index === 1 ? '#ff8f00' : '#4caf50',
                                  borderRadius: 4,
                                }
                              }}
                            />
                          </Box>
                        </TableCell>
                        <TableCell align="center">
                          <Typography variant="body1" fontWeight="600">
                            ₹{vendor.avgOrderValue}
                          </Typography>
                        </TableCell>
                        <TableCell align="center">
                          <Tooltip title="View Details">
                            <IconButton 
                              onClick={() => handleVendorDetail(vendor)}
                              sx={{ 
                                color: '#6a1b9a',
                                '&:hover': { backgroundColor: '#6a1b9a10' }
                              }}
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
          <Card elevation={0} sx={{ height: '100%', background: 'white', borderRadius: 4, border: '1px solid #e0e0e0' }}>
            <CardContent sx={{ p: 4 }}>
              <Typography variant="h5" fontWeight="bold" gutterBottom color="text.primary">
                📊 Orders by MBA Program
              </Typography>
              
              <Stack spacing={3} sx={{ mb: 4 }}>
                {analytics.programStats.map((program, index) => (
                  <Box key={program.program}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                      <Typography variant="body1" fontWeight="600" color="text.primary">
                        {program.label}
                      </Typography>
                      <Box sx={{ textAlign: 'right' }}>
                        <Typography variant="h6" fontWeight="bold" color="text.primary">
                          {program.orderCount}
                        </Typography>
                        <Typography variant="caption" color="text.secondary" fontWeight="500">
                          {program.percentage.toFixed(1)}%
                        </Typography>
                      </Box>
                    </Box>
                    <LinearProgress 
                      variant="determinate" 
                      value={program.percentage} 
                      sx={{ 
                        height: 10, 
                        borderRadius: 5,
                        backgroundColor: '#f0f0f0',
                        '& .MuiLinearProgress-bar': {
                          backgroundColor: index === 0 ? '#6a1b9a' : index === 1 ? '#ff8f00' : '#4caf50',
                          borderRadius: 5,
                        }
                      }}
                    />
                  </Box>
                ))}
              </Stack>

              <Divider sx={{ my: 3 }} />
              
              <Typography variant="h6" fontWeight="bold" gutterBottom color="text.primary">
                💳 Payment Methods
              </Typography>
              <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
                <Chip 
                  label={`Monthly: ${analytics.paymentStats.monthly}`}
                  sx={{
                    backgroundColor: '#6a1b9a20',
                    color: '#6a1b9a',
                    fontWeight: 600,
                    fontSize: '0.9rem'
                  }}
                />
                <Chip 
                  label={`On-spot: ${analytics.paymentStats.spot}`}
                  sx={{
                    backgroundColor: '#ff8f0020',
                    color: '#ff8f00',
                    fontWeight: 600,
                    fontSize: '0.9rem'
                  }}
                />
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );

  const renderAnalytics = () => (
    <Box>
      <Paper elevation={0} sx={{ background: 'white', borderRadius: 4, p: 4, mb: 4, border: '1px solid #e0e0e0' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h4" fontWeight="bold" color="text.primary">
            📈 Detailed Analytics
          </Typography>
          <FormControl size="small" sx={{ minWidth: 150 }}>
            <InputLabel>Time Range</InputLabel>
            <Select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              sx={{ borderRadius: 2 }}
            >
              <MenuItem value="day">Today</MenuItem>
              <MenuItem value="week">This Week</MenuItem>
              <MenuItem value="month">This Month</MenuItem>
              <MenuItem value="all">All Time</MenuItem>
            </Select>
          </FormControl>
        </Box>
      </Paper>

      <Grid container spacing={4}>
        {/* Popular Items */}
        <Grid item xs={12} lg={6}>
          <Card elevation={0} sx={{ background: 'white', borderRadius: 4, border: '1px solid #e0e0e0' }}>
            <CardContent sx={{ p: 4 }}>
              <Typography variant="h5" fontWeight="bold" gutterBottom color="text.primary">
                🔥 Most Popular Items
              </Typography>
              <Stack spacing={2}>
                {analytics.popularItems.slice(0, 8).map((item, index) => (
                  <Paper 
                    key={item.name} 
                    elevation={0}
                    sx={{ 
                      p: 2, 
                      border: '1px solid #e0e0e0',
                      borderRadius: 2,
                      transition: 'all 0.3s ease',
                      '&:hover': { 
                        backgroundColor: '#f8f9fa',
                        transform: 'translateX(8px)',
                        borderColor: '#6a1b9a'
                      }
                    }}
                  >
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Avatar sx={{ 
                          bgcolor: index < 3 ? '#6a1b9a' : '#e0e0e0',
                          color: index < 3 ? 'white' : '#666',
                          width: 40,
                          height: 40,
                          fontWeight: 'bold'
                        }}>
                          #{index + 1}
                        </Avatar>
                        <Typography variant="h6" fontWeight="bold" color="text.primary">
                          {item.name}
                        </Typography>
                      </Box>
                      <Stack direction="row" spacing={1}>
                        <Chip 
                          label={`${item.count} orders`} 
                          variant="outlined"
                          sx={{ 
                            borderColor: '#6a1b9a',
                            color: '#6a1b9a',
                            fontWeight: 600
                          }}
                        />
                        <Chip 
                          label={`₹${item.revenue}`} 
                          variant="outlined"
                          sx={{ 
                            borderColor: '#ff8f00',
                            color: '#ff8f00',
                            fontWeight: 600
                          }}
                        />
                      </Stack>
                    </Box>
                  </Paper>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        {/* Peak Hours Analysis */}
        <Grid item xs={12} lg={6}>
          <Card elevation={0} sx={{ background: 'white', borderRadius: 4, border: '1px solid #e0e0e0' }}>
            <CardContent sx={{ p: 4 }}>
              <Typography variant="h5" fontWeight="bold" gutterBottom color="text.primary">
                ⏰ Peak Hours & Trends
              </Typography>
              
              <Stack spacing={4}>
                <Paper elevation={0} sx={{ p: 3, border: '1px solid #e0e0e0', borderRadius: 3 }}>
                  <Typography variant="h6" fontWeight="bold" gutterBottom color="text.primary">
                    Peak Ordering Time
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                    <Box
                      sx={{
                        width: 50,
                        height: 50,
                        borderRadius: '50%',
                        backgroundColor: '#2196f320',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <TimeIcon sx={{ color: '#2196f3' }} />
                    </Box>
                    <Typography variant="h5" fontWeight="bold" color="#2196f3">
                      12:30 PM - 1:30 PM
                    </Typography>
                  </Box>
                  <Typography variant="body1" color="text.secondary" fontWeight="500">
                    Highest order volume during lunch hours
                  </Typography>
                </Paper>

                <Paper elevation={0} sx={{ p: 3, border: '1px solid #e0e0e0', borderRadius: 3 }}>
                  <Typography variant="h6" fontWeight="bold" gutterBottom color="text.primary">
                    Busiest Day
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                    <Box
                      sx={{
                        width: 50,
                        height: 50,
                        borderRadius: '50%',
                        backgroundColor: '#ff8f0020',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <CalendarIcon sx={{ color: '#ff8f00' }} />
                    </Box>
                    <Typography variant="h5" fontWeight="bold" color="#ff8f00">
                      Wednesday
                    </Typography>
                  </Box>
                  <Typography variant="body1" color="text.secondary" fontWeight="500">
                    Mid-week shows highest ordering activity
                  </Typography>
                </Paper>

                <Paper elevation={0} sx={{ p: 3, border: '1px solid #e0e0e0', borderRadius: 3 }}>
                  <Typography variant="h6" fontWeight="bold" gutterBottom color="text.primary">
                    Average Preparation Time
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                    <Box
                      sx={{
                        width: 50,
                        height: 50,
                        borderRadius: '50%',
                        backgroundColor: '#4caf5020',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <AssessmentIcon sx={{ color: '#4caf50' }} />
                    </Box>
                    <Typography variant="h5" fontWeight="bold" color="#4caf50">
                      18 minutes
                    </Typography>
                  </Box>
                  <Typography variant="body1" color="text.secondary" fontWeight="500">
                    Efficient service across all vendors
                  </Typography>
                </Paper>

                <Alert 
                  severity="info" 
                  sx={{ 
                    borderRadius: 3,
                    '& .MuiAlert-message': { fontSize: '1rem', fontWeight: 500 }
                  }}
                >
                  Consider promoting early bird discounts for 11:30 AM - 12:00 PM to distribute load
                </Alert>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        {/* KPI Cards */}
        <Grid item xs={12}>
          <Card elevation={0} sx={{ background: 'white', borderRadius: 4, border: '1px solid #e0e0e0' }}>
            <CardContent sx={{ p: 4 }}>
              <Typography variant="h5" fontWeight="bold" gutterBottom color="text.primary">
                📊 Key Performance Indicators
              </Typography>
              
              <Grid container spacing={3} sx={{ mt: 2 }}>
                <Grid item xs={12} sm={6} md={3}>
                  <Paper elevation={0} sx={{ textAlign: 'center', p: 3, border: '2px solid #6a1b9a20', borderRadius: 3 }}>
                    <PeopleIcon sx={{ fontSize: 50, color: '#6a1b9a', mb: 2 }} />
                    <Typography variant="h4" fontWeight="bold" color="#6a1b9a" gutterBottom>
                      {analytics.totalOrders}
                    </Typography>
                    <Typography variant="h6" color="text.secondary" fontWeight="600">
                      Total Orders Served
                    </Typography>
                  </Paper>
                </Grid>
                
                <Grid item xs={12} sm={6} md={3}>
                  <Paper elevation={0} sx={{ textAlign: 'center', p: 3, border: '2px solid #4caf5020', borderRadius: 3 }}>
                    <TimelineIcon sx={{ fontSize: 50, color: '#4caf50', mb: 2 }} />
                    <Typography variant="h4" fontWeight="bold" color="#4caf50" gutterBottom>
                      94.2%
                    </Typography>
                    <Typography variant="h6" color="text.secondary" fontWeight="600">
                      Customer Satisfaction
                    </Typography>
                  </Paper>
                </Grid>
                
                <Grid item xs={12} sm={6} md={3}>
                  <Paper elevation={0} sx={{ textAlign: 'center', p: 3, border: '2px solid #ff8f0020', borderRadius: 3 }}>
                    <PieChartIcon sx={{ fontSize: 50, color: '#ff8f00', mb: 2 }} />
                    <Typography variant="h4" fontWeight="bold" color="#ff8f00" gutterBottom>
                      87%
                    </Typography>
                    <Typography variant="h6" color="text.secondary" fontWeight="600">
                      Repeat Customers
                    </Typography>
                  </Paper>
                </Grid>
                
                <Grid item xs={12} sm={6} md={3}>
                  <Paper elevation={0} sx={{ textAlign: 'center', p: 3, border: '2px solid #2196f320', borderRadius: 3 }}>
                    <RestaurantIcon sx={{ fontSize: 50, color: '#2196f3', mb: 2 }} />
                    <Typography variant="h4" fontWeight="bold" color="#2196f3" gutterBottom>
                      2.3
                    </Typography>
                    <Typography variant="h6" color="text.secondary" fontWeight="600">
                      Items per Order
                    </Typography>
                  </Paper>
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
      <Paper elevation={0} sx={{ background: 'white', borderRadius: 4, p: 4, mb: 4, border: '1px solid #e0e0e0' }}>
        <Typography variant="h4" fontWeight="bold" color="text.primary" gutterBottom>
          🏪 Vendor Management
        </Typography>
      </Paper>
      
      <Grid container spacing={4}>
        {analytics.vendorStats.map((vendor, index) => (
          <Grid item xs={12} md={6} lg={4} key={vendor.id}>
            <Card 
              elevation={0} 
              sx={{ 
                height: '100%',
                background: 'white',
                borderRadius: 4,
                border: '2px solid #e0e0e0',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                  borderColor: '#6a1b9a',
                }
              }}
            >
              <CardContent sx={{ p: 4 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mb: 3 }}>
                  <Avatar 
                    sx={{ 
                      bgcolor: '#6a1b9a', 
                      width: 60, 
                      height: 60,
                      fontSize: '1.5rem',
                      fontWeight: 'bold'
                    }}
                  >
                    {vendor.name.charAt(0)}
                  </Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="h5" fontWeight="bold" color="text.primary" gutterBottom>
                      {vendor.name}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <StarIcon sx={{ fontSize: 16, color: '#ffa726' }} />
                        <Typography variant="body1" color="text.secondary" fontWeight="500">
                          {vendor.rating}/5.0
                        </Typography>
                      </Box>
                      <Chip 
                        label="Active" 
                        size="small" 
                        sx={{
                          backgroundColor: '#4caf5020',
                          color: '#4caf50',
                          fontWeight: 600
                        }}
                      />
                    </Box>
                  </Box>
                </Box>

                <Typography variant="body1" color="text.secondary" paragraph sx={{ lineHeight: 1.6 }}>
                  {vendor.description}
                </Typography>

                <Typography variant="body1" color="text.secondary" sx={{ mb: 3, fontWeight: 500 }}>
                  📞 {vendor.contact}
                </Typography>

                <Divider sx={{ my: 3 }} />

                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <Box sx={{ textAlign: 'center' }}>
                      <Typography variant="body2" color="text.secondary" fontWeight="600">
                        Orders
                      </Typography>
                      <Typography variant="h5" fontWeight="bold" color="#6a1b9a">
                        {vendor.orderCount}
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={6}>
                    <Box sx={{ textAlign: 'center' }}>
                      <Typography variant="body2" color="text.secondary" fontWeight="600">
                        Revenue
                      </Typography>
                      <Typography variant="h5" fontWeight="bold" color="#4caf50">
                        ₹{vendor.revenue.toLocaleString()}
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={6}>
                    <Box sx={{ textAlign: 'center' }}>
                      <Typography variant="body2" color="text.secondary" fontWeight="600">
                        Market Share
                      </Typography>
                      <Typography variant="h5" fontWeight="bold" color="#ff8f00">
                        {vendor.percentage.toFixed(1)}%
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={6}>
                    <Box sx={{ textAlign: 'center' }}>
                      <Typography variant="body2" color="text.secondary" fontWeight="600">
                        Avg Order
                      </Typography>
                      <Typography variant="h5" fontWeight="bold" color="#2196f3">
                        ₹{vendor.avgOrderValue}
                      </Typography>
                    </Box>
                  </Grid>
                </Grid>

                <Button
                  variant="outlined"
                  fullWidth
                  onClick={() => handleVendorDetail(vendor)}
                  startIcon={<ViewIcon />}
                  size="large"
                  sx={{ 
                    mt: 3,
                    fontWeight: 600,
                    borderRadius: 2,
                    py: 1.5
                  }}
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
            Admin Dashboard
          </Typography>
          <Typography variant="h6" color="text.secondary" fontWeight="500">
            Analytics and vendor management for SIES campus food services
          </Typography>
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
            <Tab icon={<AdminIcon sx={{ fontSize: 28 }} />} label="Overview" />
            <Tab icon={<AssessmentIcon sx={{ fontSize: 28 }} />} label="Analytics" />
            <Tab icon={<StoreIcon sx={{ fontSize: 28 }} />} label="Vendors" />
          </Tabs>
        </Paper>

        {/* Content */}
        <Box sx={{ mt: 4 }}>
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
          PaperProps={{
            sx: { borderRadius: 3 }
          }}
        >
          <DialogTitle sx={{ p: 3 }}>
            <Typography variant="h5" fontWeight="bold">
              {selectedVendorDetail?.name} - Detailed Analytics
            </Typography>
          </DialogTitle>
          <DialogContent sx={{ p: 3 }}>
            {selectedVendorDetail && (
              <Box>
                <Grid container spacing={3} sx={{ mb: 4 }}>
                  <Grid item xs={12} sm={6}>
                    <Paper elevation={0} sx={{ textAlign: 'center', p: 3, border: '2px solid #6a1b9a20', borderRadius: 3 }}>
                      <Typography variant="h3" color="#6a1b9a" fontWeight="bold" gutterBottom>
                        {selectedVendorDetail.orderCount}
                      </Typography>
                      <Typography variant="h6" color="text.secondary" fontWeight="600">Total Orders</Typography>
                    </Paper>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Paper elevation={0} sx={{ textAlign: 'center', p: 3, border: '2px solid #4caf5020', borderRadius: 3 }}>
                      <Typography variant="h3" color="#4caf50" fontWeight="bold" gutterBottom>
                        ₹{selectedVendorDetail.revenue.toLocaleString()}
                      </Typography>
                      <Typography variant="h6" color="text.secondary" fontWeight="600">Total Revenue</Typography>
                    </Paper>
                  </Grid>
                </Grid>

                <Typography variant="h5" fontWeight="bold" sx={{ mt: 4, mb: 3 }} color="text.primary">
                  Menu Performance
                </Typography>
                <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid #e0e0e0', borderRadius: 2 }}>
                  <Table>
                    <TableHead>
                      <TableRow sx={{ backgroundColor: '#f8f9fa' }}>
                        <TableCell sx={{ fontWeight: 600 }}>Item</TableCell>
                        <TableCell align="center" sx={{ fontWeight: 600 }}>Price</TableCell>
                        <TableCell align="center" sx={{ fontWeight: 600 }}>Category</TableCell>
                        <TableCell align="center" sx={{ fontWeight: 600 }}>Status</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {Object.entries(selectedVendorDetail.menu || {}).slice(0, 5).map(([itemId, item]) => (
                        <TableRow key={itemId}>
                          <TableCell sx={{ fontWeight: 500 }}>{item.name}</TableCell>
                          <TableCell align="center" sx={{ fontWeight: 600, color: '#4caf50' }}>₹{item.price}</TableCell>
                          <TableCell align="center">
                            <Chip label={item.category} size="small" variant="outlined" />
                          </TableCell>
                          <TableCell align="center">
                            <Stack direction="row" spacing={1} justifyContent="center">
                              {item.isPopular && <Chip label="Popular" size="small" color="secondary" />}
                              {item.isSpecial && <Chip label="Special" size="small" color="success" />}
                            </Stack>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Box>
            )}
          </DialogContent>
          <DialogActions sx={{ p: 3, gap: 2 }}>
            <Button onClick={() => setVendorDetailDialog(false)} size="large">Close</Button>
            <Button variant="contained" onClick={handleExportData} size="large">
              Export Vendor Data
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </Box>
  );
};

export default Admin;