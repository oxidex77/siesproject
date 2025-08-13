import React from 'react';
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Box,
  Chip,
  useTheme,
  useMediaQuery,
  Fade,
  Slide,
  Paper,
} from '@mui/material';
import {
  School as StudentIcon,
  Store as VendorIcon,
  AdminPanelSettings as AdminIcon,
  WbSunny as SunIcon,
  Restaurant as RestaurantIcon,
  TrendingUp as TrendingIcon,
  Security as SecurityIcon,
  ArrowForward as ArrowIcon,
} from '@mui/icons-material';

const Home = ({ setCurrentPage, setUserType }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const portals = [
    {
      key: 'student',
      title: 'Student Portal',
      description: 'Order food from campus vendors with ease',
      subtitle: 'Core MBA • Pharma MBA • Biotech MBA',
      icon: <StudentIcon sx={{ fontSize: 48 }} />,
      color: '#6a1b9a',
      accentColor: '#e1bee7',
      features: ['Browse Vendors', 'Compare Prices', 'Track Orders', 'Check Discounts']
    },
    {
      key: 'vendor',
      title: 'Vendor Portal',
      description: 'Manage your menu and orders efficiently',
      subtitle: 'Real-time order updates & analytics',
      icon: <VendorIcon sx={{ fontSize: 48 }} />,
      color: '#ff8f00',
      accentColor: '#ffe0b2',
      features: ['Menu Management', 'Order Tracking', 'Sales Analytics', 'Customer Insights']
    },
    {
      key: 'admin',
      title: 'Admin Portal',
      description: 'Complete analytics and vendor management',
      subtitle: 'Sales insights & performance trends',
      icon: <AdminIcon sx={{ fontSize: 48 }} />,
      color: '#4caf50',
      accentColor: '#c8e6c9',
      features: ['Vendor Analytics', 'Revenue Tracking', 'Order Trends', 'Export Reports']
    }
  ];

  const stats = [
    { label: 'Active Vendors', value: '4+', icon: <RestaurantIcon />, color: '#6a1b9a' },
    { label: 'Daily Orders', value: '150+', icon: <TrendingIcon />, color: '#ff8f00' },
    { label: 'MBA Students', value: '500+', icon: <StudentIcon />, color: '#4caf50' },
    { label: 'Secure Payments', value: '100%', icon: <SecurityIcon />, color: '#2196f3' }
  ];

  const handlePortalClick = (portalKey) => {
    setCurrentPage(portalKey);
    setUserType(portalKey);
  };

  return (
    <Box sx={{ minHeight: '100vh', pb: 8 }}>
      <Container maxWidth="lg">
        {/* Hero Section */}
        <Fade in timeout={1000}>
          <Paper
            elevation={0}
            sx={{
              background: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(10px)',
              borderRadius: 4,
              p: { xs: 4, md: 6 },
              mb: 6,
              textAlign: 'center',
              border: '1px solid rgba(255, 255, 255, 0.2)',
            }}
          >
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                mb: 4,
              }}
            >
              <Box
                sx={{
                  width: { xs: 80, sm: 100 },
                  height: { xs: 80, sm: 100 },
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #ff8f00, #ffab40)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 12px 40px rgba(255, 143, 0, 0.3)',
                  animation: 'gentle-pulse 3s ease-in-out infinite',
                  '@keyframes gentle-pulse': {
                    '0%, 100%': { transform: 'scale(1)', boxShadow: '0 12px 40px rgba(255, 143, 0, 0.3)' },
                    '50%': { transform: 'scale(1.05)', boxShadow: '0 16px 50px rgba(255, 143, 0, 0.4)' },
                  }
                }}
              >
                <SunIcon sx={{ color: 'white', fontSize: { xs: 40, sm: 50 } }} />
              </Box>
            </Box>
            
            <Typography
              variant={isMobile ? 'h4' : 'h3'}
              fontWeight="bold"
              color="primary.main"
              gutterBottom
            >
              SIES School of Business Studies
            </Typography>
            
            <Typography
              variant={isMobile ? 'h6' : 'h5'}
              color="secondary.main"
              fontWeight="500"
              gutterBottom
            >
              Food Ordering System
            </Typography>
            
            <Typography
              variant="h6"
              color="text.secondary"
              sx={{ mb: 3, maxWidth: 600, mx: 'auto' }}
            >
              Rise with Education • Order with Convenience
            </Typography>

            <Chip
              label="🍛 Fresh • Hygienic • Affordable"
              sx={{
                px: 3,
                py: 1,
                fontSize: '1.1rem',
                fontWeight: 600,
                background: 'linear-gradient(135deg, #6a1b9a, #9c27b0)',
                color: 'white',
                '& .MuiChip-label': { px: 2 }
              }}
            />
          </Paper>
        </Fade>

        {/* Stats Section */}
        <Slide direction="up" in timeout={1200}>
          <Grid container spacing={3} mb={6}>
            {stats.map((stat, index) => (
              <Grid item xs={6} md={3} key={index}>
                <Card
                  elevation={8}
                  sx={{
                    textAlign: 'center',
                    py: 3,
                    background: 'white',
                    borderRadius: 3,
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: '0 16px 40px rgba(0,0,0,0.15)',
                    },
                  }}
                >
                  <CardContent>
                    <Box sx={{ color: stat.color, mb: 2 }}>
                      {stat.icon}
                    </Box>
                    <Typography variant="h4" fontWeight="bold" sx={{ color: stat.color }}>
                      {stat.value}
                    </Typography>
                    <Typography variant="body1" color="text.secondary" fontWeight="500">
                      {stat.label}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Slide>

        {/* Portal Cards */}
        <Grid container spacing={4}>
          {portals.map((portal, index) => (
            <Grid item xs={12} md={4} key={portal.key}>
              <Slide direction="up" in timeout={1000 + (index * 200)}>
                <Card
                  elevation={12}
                  sx={{
                    height: '100%',
                    borderRadius: 4,
                    overflow: 'hidden',
                    cursor: 'pointer',
                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                    background: 'white',
                    '&:hover': {
                      transform: 'translateY(-12px) scale(1.02)',
                      boxShadow: `0 25px 50px ${portal.color}40`,
                    },
                    '&:hover .portal-icon': {
                      transform: 'scale(1.1) rotate(5deg)',
                    },
                    '&:hover .arrow-icon': {
                      transform: 'translateX(8px)',
                    }
                  }}
                  onClick={() => handlePortalClick(portal.key)}
                >
                  {/* Header Section */}
                  <Box
                    sx={{
                      background: `linear-gradient(135deg, ${portal.color}, ${portal.color}dd)`,
                      p: 3,
                      position: 'relative',
                      overflow: 'hidden',
                    }}
                  >
                    <Box
                      className="portal-icon"
                      sx={{
                        color: 'white',
                        transition: 'transform 0.3s ease',
                        mb: 2,
                      }}
                    >
                      {portal.icon}
                    </Box>
                    
                    <Typography variant="h5" fontWeight="bold" color="white" gutterBottom>
                      {portal.title}
                    </Typography>
                    
                    <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.9)' }}>
                      {portal.subtitle}
                    </Typography>

                    {/* Decorative Elements */}
                    <Box
                      sx={{
                        position: 'absolute',
                        top: -30,
                        right: -30,
                        width: 100,
                        height: 100,
                        borderRadius: '50%',
                        background: 'rgba(255,255,255,0.1)',
                      }}
                    />
                    <Box
                      sx={{
                        position: 'absolute',
                        bottom: -20,
                        right: -20,
                        width: 60,
                        height: 60,
                        borderRadius: '50%',
                        background: 'rgba(255,255,255,0.05)',
                      }}
                    />
                  </Box>

                  <CardContent sx={{ p: 3, height: 'calc(100% - 140px)', display: 'flex', flexDirection: 'column' }}>
                    <Typography variant="body1" color="text.secondary" paragraph sx={{ flex: 1 }}>
                      {portal.description}
                    </Typography>

                    {/* Features */}
                    <Box sx={{ mb: 3 }}>
                      {portal.features.map((feature, idx) => (
                        <Chip
                          key={idx}
                          label={feature}
                          size="small"
                          sx={{
                            mr: 1,
                            mb: 1,
                            backgroundColor: portal.accentColor,
                            color: portal.color,
                            fontWeight: 600,
                            border: `1px solid ${portal.color}30`,
                          }}
                        />
                      ))}
                    </Box>

                    <Button
                      variant="contained"
                      fullWidth
                      size="large"
                      endIcon={
                        <ArrowIcon 
                          className="arrow-icon"
                          sx={{ transition: 'transform 0.3s ease' }}
                        />
                      }
                      sx={{
                        background: `linear-gradient(135deg, ${portal.color}, ${portal.color}dd)`,
                        fontWeight: 600,
                        py: 1.5,
                        borderRadius: 2,
                        boxShadow: `0 8px 24px ${portal.color}40`,
                        '&:hover': {
                          background: `linear-gradient(135deg, ${portal.color}dd, ${portal.color})`,
                          boxShadow: `0 12px 32px ${portal.color}60`,
                        }
                      }}
                    >
                      Access Portal
                    </Button>
                  </CardContent>
                </Card>
              </Slide>
            </Grid>
          ))}
        </Grid>

        {/* Footer */}
        <Fade in timeout={2000}>
          <Box textAlign="center" mt={8}>
            <Paper
              elevation={4}
              sx={{
                background: 'rgba(255, 255, 255, 0.9)',
                backdropFilter: 'blur(10px)',
                borderRadius: 3,
                p: 4,
                border: '1px solid rgba(255, 255, 255, 0.2)',
              }}
            >
              <Typography
                variant="h6"
                color="primary.main"
                fontWeight="600"
                gutterBottom
              >
                🌟 Powered by SIES Innovation Lab
              </Typography>
              <Typography
                variant="body1"
                color="text.secondary"
              >
                Making campus dining smarter, one meal at a time
              </Typography>
            </Paper>
          </Box>
        </Fade>
      </Container>
    </Box>
  );
};

export default Home;