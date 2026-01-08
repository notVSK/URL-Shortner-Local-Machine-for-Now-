import React from 'react';
import { Container, Typography, Box } from '@mui/material';
import UrlShortener from '../components/UrlShortener';

const Home = () => {
  return (
    <Box sx={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      py: 4 
    }}>
      <Container maxWidth="md">
        <Box sx={{ textAlign: 'center', mb: 6, pt: 4 }}>
          <Typography 
            variant="h2" 
            component="h1" 
            gutterBottom
            sx={{ 
              color: 'white',
              fontWeight: 'bold',
              mb: 2
            }}
          >
            Make Links Short & Sweet
          </Typography>
          <Typography 
            variant="h6" 
            sx={{ 
              color: 'rgba(255,255,255,0.9)',
              maxWidth: '600px',
              mx: 'auto'
            }}
          >
            Transform long URLs into clean, shareable links in seconds
          </Typography>
        </Box>

        <UrlShortener />
      </Container>
    </Box>
  );
};

export default Home;