import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  useMediaQuery,
  useTheme,
  Menu,
  MenuItem,
} from '@mui/material';
import {
  WbSunny as SunIcon,
  Menu as MenuIcon,
  Home as HomeIcon,
  School as StudentIcon,
  Store as VendorIcon,
  AdminPanelSettings as AdminIcon,
} from '@mui/icons-material';

const Navigation = ({ currentPage, setCurrentPage }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleNavigate = (page) => {
    setCurrentPage(page);
    handleMenuClose();
  };

  const navItems = [
    { key: 'home', label: 'Home', icon: <HomeIcon /> },
    { key: 'student', label: 'Student', icon: <StudentIcon /> },
    { key: 'vendor', label: 'Vendor', icon: <VendorIcon /> },
    { key: 'admin', label: 'Admin', icon: <AdminIcon /> },
  ];

  return (
    <AppBar 
      position="fixed" 
      elevation={0}
      sx={{ 
        background: 'linear-gradient(90deg, #6a1b9a 0%, #9c27b0 100%)',
        backdropFilter: 'blur(10px)',
      }}
    >
      <Toolbar>
        <Box 
          sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            cursor: 'pointer',
            '&:hover': { opacity: 0.8 }
          }}
          onClick={() => handleNavigate('home')}
        >
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #ff8f00, #ffab40)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              mr: 2,
              boxShadow: '0 4px 12px rgba(255, 143, 0, 0.3)',
            }}
          >
            <SunIcon sx={{ color: 'white', fontSize: 24 }} />
          </Box>
          <Typography 
            variant="h6" 
            component="div" 
            sx={{ 
              fontWeight: 600,
              fontSize: { xs: '1rem', sm: '1.25rem' },
              background: 'linear-gradient(45deg, #ffffff, #f5f5f5)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            SIES Food Hub
          </Typography>
        </Box>

        <Box sx={{ flexGrow: 1 }} />

        {isMobile ? (
          <>
            <IconButton
              size="large"
              edge="start"
              color="inherit"
              aria-label="menu"
              onClick={handleMenuOpen}
            >
              <MenuIcon />
            </IconButton>
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleMenuClose}
              PaperProps={{
                sx: {
                  borderRadius: 2,
                  mt: 1,
                  minWidth: 160,
                  boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                }
              }}
            >
              {navItems.map((item) => (
                <MenuItem 
                  key={item.key}
                  onClick={() => handleNavigate(item.key)}
                  sx={{
                    py: 1.5,
                    px: 2,
                    '&:hover': {
                      backgroundColor: 'rgba(106, 27, 154, 0.08)',
                    },
                    ...(currentPage === item.key && {
                      backgroundColor: 'rgba(106, 27, 154, 0.12)',
                      color: 'primary.main',
                    }),
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    {item.icon}
                    {item.label}
                  </Box>
                </MenuItem>
              ))}
            </Menu>
          </>
        ) : (
          <Box sx={{ display: 'flex', gap: 1 }}>
            {navItems.map((item) => (
              <Button
                key={item.key}
                color="inherit"
                startIcon={item.icon}
                onClick={() => handleNavigate(item.key)}
                sx={{
                  px: 3,
                  py: 1,
                  borderRadius: 3,
                  textTransform: 'none',
                  fontSize: '1rem',
                  fontWeight: 500,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    transform: 'translateY(-2px)',
                  },
                  ...(currentPage === item.key && {
                    backgroundColor: 'rgba(255, 255, 255, 0.15)',
                    boxShadow: '0 4px 12px rgba(255, 255, 255, 0.2)',
                  }),
                }}
              >
                {item.label}
              </Button>
            ))}
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Navigation;