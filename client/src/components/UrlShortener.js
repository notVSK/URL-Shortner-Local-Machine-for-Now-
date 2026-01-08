import React, { useState } from 'react';
import {
  Paper,
  TextField,
  Button,
  Box,
  Typography,
  Card,
  CardContent,
  IconButton,
  Collapse,
  FormControlLabel,
  Switch,
  Grid
} from '@mui/material';
import {
  ContentCopy,
  ExpandMore,
  ExpandLess,
  Analytics,
  Share
} from '@mui/icons-material';
import { toast } from 'react-hot-toast';
import axios from 'axios';

const UrlShortener = () => {
  const [originalUrl, setOriginalUrl] = useState('');
  const [customCode, setCustomCode] = useState('');
  const [expiresIn, setExpiresIn] = useState('');
  const [useCustomCode, setUseCustomCode] = useState(false);
  const [useExpiration, setUseExpiration] = useState(false);
  const [shortenedUrl, setShortenedUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!originalUrl) {
      toast.error('Please enter a URL');
      return;
    }

    setLoading(true);
    try {
      const payload = { originalUrl };
      if (useCustomCode && customCode) payload.customCode = customCode;
      if (useExpiration && expiresIn) payload.expiresIn = parseInt(expiresIn);

      const response = await axios.post('/api/url/shorten', payload);
      setShortenedUrl(response.data);
      toast.success('URL shortened successfully!');
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to shorten URL');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard!');
  };

  const shareUrl = (url) => {
    if (navigator.share) {
      navigator.share({
        title: 'Shortened URL',
        url: url
      });
    } else {
      copyToClipboard(url);
    }
  };

  return (
    <Box sx={{ maxWidth: 600, mx: 'auto' }}>
      <Paper 
        elevation={0} 
        sx={{ 
          p: 4, 
          borderRadius: 3,
          background: 'rgba(255,255,255,0.95)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255,255,255,0.2)'
        }}
      >
        
        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Paste your long URL here"
            value={originalUrl}
            onChange={(e) => setOriginalUrl(e.target.value)}
            placeholder="https://example.com/very-long-url"
            margin="normal"
            required
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 2,
                backgroundColor: 'white',
                '&:hover fieldset': {
                  borderColor: '#667eea',
                },
                '&.Mui-focused fieldset': {
                  borderColor: '#667eea',
                }
              }
            }}
          />

          <Box sx={{ mt: 2, mb: 2 }}>
            <Button
              onClick={() => setShowAdvanced(!showAdvanced)}
              startIcon={showAdvanced ? <ExpandLess /> : <ExpandMore />}
              variant="text"
            >
              Advanced Options
            </Button>
          </Box>

          <Collapse in={showAdvanced}>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={useCustomCode}
                      onChange={(e) => setUseCustomCode(e.target.checked)}
                    />
                  }
                  label="Custom Short Code"
                />
                {useCustomCode && (
                  <TextField
                    fullWidth
                    label="Custom Code"
                    value={customCode}
                    onChange={(e) => setCustomCode(e.target.value)}
                    placeholder="my-custom-code"
                    margin="normal"
                    size="small"
                  />
                )}
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={useExpiration}
                      onChange={(e) => setUseExpiration(e.target.checked)}
                    />
                  }
                  label="Set Expiration"
                />
                {useExpiration && (
                  <TextField
                    fullWidth
                    label="Expires in (days)"
                    type="number"
                    value={expiresIn}
                    onChange={(e) => setExpiresIn(e.target.value)}
                    placeholder="30"
                    margin="normal"
                    size="small"
                  />
                )}
              </Grid>
            </Grid>
          </Collapse>

          <Button
            type="submit"
            variant="contained"
            fullWidth
            size="large"
            disabled={loading}
            sx={{ 
              mt: 3,
              py: 1.5,
              borderRadius: 2,
              background: 'linear-gradient(45deg, #667eea 30%, #764ba2 90%)',
              boxShadow: '0 3px 15px rgba(102, 126, 234, 0.4)',
              '&:hover': {
                background: 'linear-gradient(45deg, #5a6fd8 30%, #6a4190 90%)',
                boxShadow: '0 5px 20px rgba(102, 126, 234, 0.6)',
              }
            }}
          >
            {loading ? 'Creating magic...' : '✨ Shorten URL'}
          </Button>
        </form>

        {shortenedUrl && (
          <Card sx={{ 
            mt: 3, 
            borderRadius: 2,
            background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
            border: '1px solid rgba(102, 126, 234, 0.2)'
          }}>
            <CardContent>
              <Typography variant="h6" gutterBottom sx={{ color: '#4a5568', mb: 3 }}>
                🎉 Your link is ready!
              </Typography>
              
              <Box sx={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: 1, 
                mb: 3,
                p: 2,
                backgroundColor: 'white',
                borderRadius: 2,
                border: '2px dashed #667eea'
              }}>
                <TextField
                  fullWidth
                  value={shortenedUrl.shortUrl}
                  InputProps={{ 
                    readOnly: true,
                    style: { fontWeight: 'bold', color: '#667eea' }
                  }}
                  size="small"
                  variant="standard"
                  sx={{ '& .MuiInput-underline:before': { display: 'none' } }}
                />
                <IconButton 
                  onClick={() => copyToClipboard(shortenedUrl.shortUrl)}
                  sx={{ 
                    backgroundColor: '#667eea',
                    color: 'white',
                    '&:hover': { backgroundColor: '#5a6fd8' }
                  }}
                >
                  <ContentCopy />
                </IconButton>
                <IconButton 
                  onClick={() => shareUrl(shortenedUrl.shortUrl)}
                  sx={{ 
                    backgroundColor: '#667eea',
                    color: 'white',
                    '&:hover': { backgroundColor: '#5a6fd8' }
                  }}
                >
                  <Share />
                </IconButton>
              </Box>

              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', justifyContent: 'center' }}>
                <Button
                  variant="outlined"
                  startIcon={<Analytics />}
                  href={`/analytics/${shortenedUrl.urlCode}`}
                  size="small"
                  sx={{
                    borderColor: '#667eea',
                    color: '#667eea',
                    '&:hover': {
                      borderColor: '#5a6fd8',
                      backgroundColor: 'rgba(102, 126, 234, 0.1)'
                    }
                  }}
                >
                  View Analytics
                </Button>
              </Box>
            </CardContent>
          </Card>
        )}
      </Paper>
    </Box>
  );
};

export default UrlShortener;