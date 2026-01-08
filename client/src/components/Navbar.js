import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import LinkIcon from '@mui/icons-material/Link';

const Navbar = () => {
  const location = useLocation();

  return (
    <AppBar 
      position="static" 
      elevation={2}
      sx={{ 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        boxShadow: '0 4px 20px rgba(102, 126, 234, 0.3)'
      }}
    >
      <Toolbar>
        <LinkIcon sx={{ mr: 2, color: 'white' }} />
        <Typography 
          variant="h6" 
          component="div"
          sx={{ 
            color: 'white',
            fontWeight: 'bold',
            letterSpacing: '0.5px'
          }}
        >
          LinkSnap
        </Typography>
        <Box sx={{ display: 'flex', gap: 1, ml: 'auto' }}>
          <Button 
            color="inherit" 
            component={RouterLink} 
            to="/"
            variant={location.pathname === '/' ? 'contained' : 'text'}
            sx={{
              borderRadius: 2,
              px: 3,
              ...(location.pathname === '/' && {
                backgroundColor: 'rgba(255,255,255,0.2)',
                '&:hover': { backgroundColor: 'rgba(255,255,255,0.3)' }
              })
            }}
          >
            Home
          </Button>
          <Button 
            color="inherit" 
            component={RouterLink} 
            to="/dashboard"
            variant={location.pathname === '/dashboard' ? 'contained' : 'text'}
            sx={{
              borderRadius: 2,
              px: 3,
              ...(location.pathname === '/dashboard' && {
                backgroundColor: 'rgba(255,255,255,0.2)',
                '&:hover': { backgroundColor: 'rgba(255,255,255,0.3)' }
              })
            }}
          >
            Dashboard
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;