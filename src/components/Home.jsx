import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Container, 
  Typography, 
  Button, 
  Grid, 
  Card,
  CardContent,
  Chip,
  IconButton,
  Avatar,
  Fade,
  Slide,
  useTheme,
  useMediaQuery,
  Stack,
  Paper
} from '@mui/material';
import {
  School as StudentIcon,
  Store as VendorIcon,
  AdminPanelSettings as AdminIcon,
  ArrowForward as ArrowIcon,
  TrendingUp as TrendingIcon,
  Restaurant as RestaurantIcon,
  Security as SecurityIcon,
  Speed as SpeedIcon,
  Star as StarIcon,
  CheckCircle as CheckIcon,
  PlayArrow as PlayIcon,
  LocalOffer as OfferIcon,
  KeyboardArrowDown as ArrowDownIcon
} from '@mui/icons-material';

const Home = ({ setCurrentPage, setUserType }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [hoveredCard, setHoveredCard] = useState(null);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const portals = [
    {
      key: 'student',
      title: 'Student Portal',
      description: 'Discover delicious campus cuisine with instant ordering and real-time tracking',
      subtitle: 'Core MBA • Pharma MBA • Biotech MBA',
      icon: <StudentIcon sx={{ fontSize: 40 }} />,
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      features: ['🍽️ 4+ Premium Vendors', '⚡ 30-Second Ordering', '📱 Live Tracking', '🎁 Student Discounts'],
      stats: { orders: '500+', rating: '4.9' }
    },
    {
      key: 'vendor',
      title: 'Vendor Portal',
      description: 'Streamline operations with intelligent menu management and analytics dashboard',
      subtitle: 'Complete Business Suite',
      icon: <VendorIcon sx={{ fontSize: 40 }} />,
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      features: ['📊 Real-time Analytics', '🔔 Smart Notifications', '💼 Menu Control', '📈 Revenue Insights'],
      stats: { vendors: '4+', growth: '+25%' }
    },
    {
      key: 'admin',
      title: 'Admin Portal',
      description: 'Advanced business intelligence with comprehensive analytics and strategic insights',
      subtitle: 'Executive Dashboard',
      icon: <AdminIcon sx={{ fontSize: 40 }} />,
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      features: ['📊 Advanced Reports', '🏆 Performance KPIs', '📤 Data Exports', '🎯 Strategic Planning'],
      stats: { insights: '50+', accuracy: '99.9%' }
    }
  ];

  const stats = [
    { label: 'Active Students', value: '500+', icon: <StudentIcon />, color: '#667eea' },
    { label: 'Daily Orders', value: '150+', icon: <TrendingIcon />, color: '#f5576c' },
    { label: 'Partner Vendors', value: '4+', icon: <RestaurantIcon />, color: '#00f2fe' },
    { label: 'Success Rate', value: '99.9%', icon: <CheckIcon />, color: '#38f9d7' }
  ];

  const features = [
    {
      icon: <SpeedIcon />,
      title: 'Lightning Fast',
      description: 'Order in under 30 seconds with our streamlined interface',
      color: '#667eea'
    },
    {
      icon: <SecurityIcon />,
      title: 'Bank-Grade Security',
      description: 'Your data and transactions are protected with enterprise security',
      color: '#f5576c'
    },
    {
      icon: <OfferIcon />,
      title: 'Smart Pricing',
      description: 'Dynamic pricing with exclusive student discounts and offers',
      color: '#00f2fe'
    },
    {
      icon: <CheckIcon />,
      title: 'Quality Assured',
      description: 'ISO certified vendors with fresh, premium ingredients',
      color: '#38f9d7'
    }
  ];

  const handlePortalClick = (portalKey) => {
    setCurrentPage(portalKey);
    setUserType(portalKey);
  };

  return (
    <Box sx={{ 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a2e 25%, #16213e 50%, #0f3460 75%, #533483 100%)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Animated Background */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `
            radial-gradient(circle at 20% 80%, rgba(120, 119, 198, 0.3) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(255, 119, 198, 0.3) 0%, transparent 50%),
            radial-gradient(circle at 40% 40%, rgba(120, 219, 255, 0.2) 0%, transparent 50%)
          `,
          animation: 'float 20s ease-in-out infinite',
          '@keyframes float': {
            '0%, 100%': { transform: 'scale(1) rotate(0deg)' },
            '33%': { transform: 'scale(1.1) rotate(120deg)' },
            '66%': { transform: 'scale(0.9) rotate(240deg)' }
          }
        }}
      />

      {/* Floating Orbs */}
      {[...Array(6)].map((_, i) => (
        <Box
          key={i}
          sx={{
            position: 'absolute',
            width: { xs: 60, md: 120 },
            height: { xs: 60, md: 120 },
            borderRadius: '50%',
            background: `linear-gradient(135deg, ${['#667eea', '#f093fb', '#4facfe', '#38f9d7', '#f5576c', '#764ba2'][i]} 0%, transparent 70%)`,
            opacity: 0.1,
            top: `${20 + (i * 15)}%`,
            left: `${10 + (i * 15)}%`,
            animation: `orbit${i} ${15 + i * 3}s linear infinite`,
            '@keyframes orbit0': {
              '0%': { transform: 'translate(0, 0) rotate(0deg)' },
              '100%': { transform: 'translate(100px, 50px) rotate(360deg)' }
            },
            '@keyframes orbit1': {
              '0%': { transform: 'translate(0, 0) rotate(0deg)' },
              '100%': { transform: 'translate(-80px, 100px) rotate(-360deg)' }
            },
            '@keyframes orbit2': {
              '0%': { transform: 'translate(0, 0) rotate(0deg)' },
              '100%': { transform: 'translate(120px, -60px) rotate(360deg)' }
            },
            '@keyframes orbit3': {
              '0%': { transform: 'translate(0, 0) rotate(0deg)' },
              '100%': { transform: 'translate(-100px, -80px) rotate(-360deg)' }
            },
            '@keyframes orbit4': {
              '0%': { transform: 'translate(0, 0) rotate(0deg)' },
              '100%': { transform: 'translate(90px, 120px) rotate(360deg)' }
            },
            '@keyframes orbit5': {
              '0%': { transform: 'translate(0, 0) rotate(0deg)' },
              '100%': { transform: 'translate(-70px, -100px) rotate(-360deg)' }
            }
          }}
        />
      ))}

      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
        {/* Hero Section */}
        <Fade in timeout={1000}>
          <Box sx={{ textAlign: 'center', pt: { xs: 10, md: 15 }, pb: { xs: 8, md: 12 } }}>
            {/* Logo */}
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                mb: { xs: 4, md: 6 },
              }}
            >
              <Box
                sx={{
                  width: { xs: 100, md: 140 },
                  height: { xs: 100, md: 140 },
                  borderRadius: '30%',
                  background: 'linear-gradient(135deg, #667eea, #764ba2, #f093fb)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  animation: 'pulse 3s ease-in-out infinite',
                  '@keyframes pulse': {
                    '0%, 100%': { 
                      transform: 'scale(1)',
                      boxShadow: '0 0 0 0 rgba(102, 126, 234, 0.7)'
                    },
                    '50%': { 
                      transform: 'scale(1.05)',
                      boxShadow: '0 0 0 20px rgba(102, 126, 234, 0)'
                    }
                  },
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: -5,
                    left: -5,
                    right: -5,
                    bottom: -5,
                    borderRadius: '30%',
                    background: 'linear-gradient(135deg, #667eea, #764ba2, #f093fb)',
                    zIndex: -1,
                    filter: 'blur(10px)',
                    opacity: 0.7
                  }
                }}
              >
                <Typography sx={{ fontSize: { xs: 40, md: 50 }, color: 'white' }}>
                  🍽️
                </Typography>
              </Box>
            </Box>
            
            {/* Main Title */}
            <Typography
              variant={isMobile ? 'h2' : 'h1'}
              sx={{
                fontWeight: 900,
                background: 'linear-gradient(135deg, #fff 0%, #f8f9fa 50%, #667eea 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                mb: 2,
                letterSpacing: '-0.02em',
                lineHeight: 1.1
              }}
            >
              SIES Business School
            </Typography>
            
            <Typography
              variant={isMobile ? 'h4' : 'h2'}
              sx={{
                fontWeight: 700,
                color: 'rgba(255, 255, 255, 0.9)',
                mb: 3,
                background: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(102, 126, 234, 0.8) 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}
            >
              Smart Campus Dining
            </Typography>
            
            <Typography
              variant={isMobile ? 'h6' : 'h5'}
              sx={{
                color: 'rgba(255, 255, 255, 0.7)',
                maxWidth: 600,
                mx: 'auto',
                mb: 6,
                lineHeight: 1.6,
                fontWeight: 400
              }}
            >
              Revolutionary food ordering platform designed for the modern MBA experience
            </Typography>

            {/* CTA Buttons */}
            <Stack 
              direction={{ xs: 'column', sm: 'row' }} 
              spacing={3} 
              alignItems="center" 
              justifyContent="center"
              sx={{ mb: 6 }}
            >
              <Button
                variant="contained"
                size="large"
                onClick={() => handlePortalClick('student')}
                endIcon={<ArrowIcon />}
                sx={{
                  px: 5,
                  py: 2,
                  fontSize: '1.2rem',
                  fontWeight: 700,
                  borderRadius: 8,
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  boxShadow: '0 12px 40px rgba(102, 126, 234, 0.4)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(10px)',
                  '&:hover': {
                    transform: 'translateY(-3px) scale(1.02)',
                    boxShadow: '0 20px 60px rgba(102, 126, 234, 0.6)',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                  },
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
                }}
              >
                Start Ordering
              </Button>
              
              <Button
                variant="outlined"
                size="large"
                startIcon={<PlayIcon />}
                sx={{
                  px: 5,
                  py: 2,
                  fontSize: '1.1rem',
                  fontWeight: 600,
                  borderRadius: 8,
                  borderColor: 'rgba(255, 255, 255, 0.3)',
                  color: 'white',
                  backdropFilter: 'blur(10px)',
                  background: 'rgba(255, 255, 255, 0.05)',
                  '&:hover': {
                    borderColor: 'rgba(255, 255, 255, 0.6)',
                    background: 'rgba(255, 255, 255, 0.1)',
                    transform: 'translateY(-3px) scale(1.02)',
                  },
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
                }}
              >
                Watch Demo
              </Button>
            </Stack>

            {/* Trust Indicators */}
            <Stack 
              direction={{ xs: 'column', sm: 'row' }} 
              spacing={2} 
              alignItems="center" 
              justifyContent="center"
            >
              {[
                { icon: StarIcon, label: '4.9/5 Rating', color: '#ffd700' },
                { icon: SpeedIcon, label: '30-Sec Ordering', color: '#00f2fe' },
                { icon: CheckIcon, label: 'ISO Certified', color: '#38f9d7' }
              ].map((item, index) => (
                <Chip
                  key={index}
                  icon={<item.icon sx={{ color: item.color }} />}
                  label={item.label}
                  sx={{
                    px: 3,
                    py: 1,
                    fontSize: '1rem',
                    fontWeight: 600,
                    background: 'rgba(255, 255, 255, 0.1)',
                    color: 'white',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    borderRadius: 6
                  }}
                />
              ))}
            </Stack>
          </Box>
        </Fade>

        {/* Stats Section */}
        <Slide direction="up" in timeout={1200}>
          <Grid container spacing={3} sx={{ mb: 12 }}>
            {stats.map((stat, index) => (
              <Grid item xs={6} md={3} key={index}>
                <Paper
                  elevation={0}
                  sx={{
                    background: 'rgba(255, 255, 255, 0.08)',
                    backdropFilter: 'blur(20px)',
                    borderRadius: 4,
                    p: 3,
                    textAlign: 'center',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                    '&:hover': {
                      transform: 'translateY(-10px) scale(1.03)',
                      background: 'rgba(255, 255, 255, 0.12)',
                      boxShadow: '0 25px 50px rgba(0, 0, 0, 0.3)',
                      borderColor: stat.color
                    },
                  }}
                >
                  <Box
                    sx={{
                      width: 60,
                      height: 60,
                      borderRadius: '50%',
                      background: `linear-gradient(135deg, ${stat.color}, ${stat.color}dd)`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mx: 'auto',
                      mb: 2,
                      color: 'white',
                      boxShadow: `0 8px 25px ${stat.color}40`,
                    }}
                  >
                    {React.cloneElement(stat.icon, { sx: { fontSize: 28 } })}
                  </Box>
                  <Typography variant="h4" fontWeight="bold" color="white" gutterBottom>
                    {stat.value}
                  </Typography>
                  <Typography variant="body1" color="rgba(255, 255, 255, 0.8)" fontWeight="600">
                    {stat.label}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Slide>

        {/* Portal Cards */}
        <Grid container spacing={4} sx={{ mb: 12 }}>
          {portals.map((portal, index) => (
            <Grid item xs={12} lg={4} key={portal.key}>
              <Slide direction="up" in timeout={1000 + (index * 200)}>
                <Card
                  elevation={0}
                  onMouseEnter={() => setHoveredCard(portal.key)}
                  onMouseLeave={() => setHoveredCard(null)}
                  sx={{
                    height: '100%',
                    borderRadius: 5,
                    background: 'rgba(255, 255, 255, 0.08)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    cursor: 'pointer',
                    transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                    position: 'relative',
                    overflow: 'hidden',
                    '&:hover': {
                      transform: 'translateY(-15px) scale(1.02)',
                      background: 'rgba(255, 255, 255, 0.12)',
                      boxShadow: '0 30px 80px rgba(0, 0, 0, 0.4)',
                      borderColor: 'rgba(255, 255, 255, 0.3)'
                    },
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      height: 4,
                      background: portal.gradient,
                      transform: hoveredCard === portal.key ? 'scaleX(1)' : 'scaleX(0)',
                      transformOrigin: 'left',
                      transition: 'transform 0.3s ease'
                    }
                  }}
                  onClick={() => handlePortalClick(portal.key)}
                >
                  <CardContent sx={{ p: 4, height: '100%', display: 'flex', flexDirection: 'column' }}>
                    {/* Icon */}
                    <Box
                      sx={{
                        width: 80,
                        height: 80,
                        borderRadius: 3,
                        background: portal.gradient,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        mb: 3,
                        transition: 'transform 0.3s ease',
                        transform: hoveredCard === portal.key ? 'scale(1.1) rotate(5deg)' : 'scale(1)',
                        boxShadow: '0 12px 30px rgba(0, 0, 0, 0.3)',
                      }}
                    >
                      {portal.icon}
                    </Box>
                    
                    <Typography variant="h5" fontWeight="bold" color="white" gutterBottom>
                      {portal.title}
                    </Typography>
                    
                    <Typography 
                      variant="body1" 
                      color="rgba(255, 255, 255, 0.7)" 
                      paragraph 
                      sx={{ lineHeight: 1.6, flex: 1 }}
                    >
                      {portal.description}
                    </Typography>
                    
                    <Typography 
                      variant="body2" 
                      sx={{ 
                        color: 'rgba(255, 255, 255, 0.8)',
                        fontWeight: 600,
                        mb: 3,
                        fontSize: '0.95rem'
                      }}
                    >
                      {portal.subtitle}
                    </Typography>

                    {/* Features */}
                    <Stack spacing={1.5} sx={{ mb: 4 }}>
                      {portal.features.map((feature, idx) => (
                        <Box
                          key={idx}
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            p: 2,
                            borderRadius: 3,
                            backgroundColor: 'rgba(255, 255, 255, 0.08)',
                            backdropFilter: 'blur(10px)',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                            transition: 'all 0.3s ease',
                            '&:hover': {
                              backgroundColor: 'rgba(255, 255, 255, 0.12)',
                              transform: 'translateX(5px)'
                            }
                          }}
                        >
                          <Typography 
                            variant="body2" 
                            sx={{ 
                              color: 'white',
                              fontWeight: 600,
                              fontSize: '0.9rem'
                            }}
                          >
                            {feature}
                          </Typography>
                        </Box>
                      ))}
                    </Stack>

                    {/* Stats */}
                    <Box sx={{ display: 'flex', gap: 2, mb: 4 }}>
                      {Object.entries(portal.stats).map(([key, value]) => (
                        <Box key={key} sx={{ textAlign: 'center', flex: 1 }}>
                          <Typography variant="h6" fontWeight="bold" color="white">
                            {value}
                          </Typography>
                          <Typography variant="caption" color="rgba(255, 255, 255, 0.6)" sx={{ textTransform: 'capitalize' }}>
                            {key}
                          </Typography>
                        </Box>
                      ))}
                    </Box>

                    <Button
                      variant="contained"
                      fullWidth
                      size="large"
                      endIcon={
                        <ArrowIcon 
                          sx={{ 
                            transition: 'transform 0.3s ease',
                            transform: hoveredCard === portal.key ? 'translateX(5px)' : 'translateX(0)'
                          }}
                        />
                      }
                      sx={{
                        background: portal.gradient,
                        fontWeight: 700,
                        py: 2,
                        borderRadius: 4,
                        fontSize: '1.1rem',
                        boxShadow: '0 8px 25px rgba(0, 0, 0, 0.3)',
                        '&:hover': {
                          background: portal.gradient,
                          filter: 'brightness(1.1)',
                          boxShadow: '0 12px 35px rgba(0, 0, 0, 0.4)',
                          transform: 'translateY(-2px)'
                        },
                        transition: 'all 0.3s ease'
                      }}
                    >
                      Enter Portal
                    </Button>
                  </CardContent>
                </Card>
              </Slide>
            </Grid>
          ))}
        </Grid>

        {/* Features Section */}
        <Fade in timeout={2000}>
          <Paper
            elevation={0}
            sx={{
              background: 'rgba(255, 255, 255, 0.08)',
              backdropFilter: 'blur(25px)',
              borderRadius: 6,
              p: { xs: 4, md: 6 },
              mb: 8,
              border: '1px solid rgba(255, 255, 255, 0.1)',
              position: 'relative',
              overflow: 'hidden',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
                zIndex: -1
              }
            }}
          >
            <Typography
              variant={isMobile ? 'h4' : 'h3'}
              fontWeight="bold"
              textAlign="center"
              color="white"
              gutterBottom
              sx={{ mb: 6 }}
            >
              Why Choose SIES Food Hub?
            </Typography>
            
            <Grid container spacing={4}>
              {features.map((feature, index) => (
                <Grid item xs={12} sm={6} md={3} key={index}>
                  <Box sx={{ textAlign: 'center' }}>
                    <Box
                      sx={{
                        width: 80,
                        height: 80,
                        borderRadius: '50%',
                        background: `linear-gradient(135deg, ${feature.color}, ${feature.color}dd)`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        mx: 'auto',
                        mb: 3,
                        boxShadow: `0 12px 30px ${feature.color}40`,
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          transform: 'scale(1.1) rotate(10deg)',
                          boxShadow: `0 20px 40px ${feature.color}60`
                        }
                      }}
                    >
                      {React.cloneElement(feature.icon, { 
                        sx: { fontSize: 35, color: 'white' } 
                      })}
                    </Box>
                    <Typography variant="h6" fontWeight="bold" color="white" gutterBottom>
                      {feature.title}
                    </Typography>
                    <Typography variant="body1" color="rgba(255, 255, 255, 0.7)" textAlign="center">
                      {feature.description}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Paper>
        </Fade>

        {/* Footer */}
        <Fade in timeout={2500}>
          <Box textAlign="center" pb={8}>
            <Typography
              variant={isMobile ? 'h5' : 'h4'}
              fontWeight="bold"
              sx={{
                background: 'linear-gradient(135deg, #ffffff 0%, #667eea 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                mb: 2,
              }}
            >
              🚀 Powered by SIES Innovation Lab
            </Typography>
            <Typography
              variant="h6"
              color="rgba(255, 255, 255, 0.7)"
              fontWeight="500"
            >
              Transforming campus dining through cutting-edge technology
            </Typography>
            
            {/* Scroll indicator */}
            <Box
              sx={{
                position: 'absolute',
                bottom: 30,
                left: '50%',
                transform: 'translateX(-50%)',
                animation: 'bounce 2s infinite',
                '@keyframes bounce': {
                  '0%, 20%, 50%, 80%, 100%': { transform: 'translateX(-50%) translateY(0)' },
                  '40%': { transform: 'translateX(-50%) translateY(-10px)' },
                  '60%': { transform: 'translateX(-50%) translateY(-5px)' }
                }
              }}
            >
              <IconButton sx={{ color: 'rgba(255, 255, 255, 0.5)' }}>
                <ArrowDownIcon />
              </IconButton>
            </Box>
          </Box>
        </Fade>
      </Container>
    </Box>
  );
};

export default Home;