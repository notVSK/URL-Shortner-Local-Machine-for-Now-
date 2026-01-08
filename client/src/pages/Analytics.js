import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  Grid,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  LinearProgress
} from '@mui/material';
import {
  TrendingUp,
  Today,
  DateRange,
  CalendarMonth,
  Link,
  Visibility
} from '@mui/icons-material';
import { toast } from 'react-hot-toast';
import axios from 'axios';

const Analytics = () => {
  const { code } = useParams();
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, [code]);

  const fetchAnalytics = async () => {
    try {
      const response = await axios.get(`/api/url/analytics/${code}`);
      setAnalytics(response.data);
    } catch (error) {
      toast.error('Failed to fetch analytics');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <LinearProgress />
        <Typography sx={{ mt: 2 }}>Loading analytics...</Typography>
      </Container>
    );
  }

  if (!analytics) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Typography variant="h5">Analytics not found</Typography>
      </Container>
    );
  }

  const statsCards = [
    {
      icon: <TrendingUp />,
      title: 'Total Clicks',
      value: analytics.totalClicks,
      color: 'primary'
    },
    {
      icon: <Today />,
      title: 'Last 24 Hours',
      value: analytics.analytics.clicksLast24h,
      color: 'success'
    },
    {
      icon: <DateRange />,
      title: 'Last 7 Days',
      value: analytics.analytics.clicksLast7d,
      color: 'info'
    },
    {
      icon: <CalendarMonth />,
      title: 'Last 30 Days',
      value: analytics.analytics.clicksLast30d,
      color: 'warning'
    }
  ];

  return (
    <Box sx={{ 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)'
    }}>
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Typography 
          variant="h4" 
          gutterBottom
          sx={{ 
            fontWeight: 'bold',
            color: '#4a5568',
            mb: 4
          }}
        >
          📈 Analytics for {analytics.urlCode}
        </Typography>

      {/* URL Info Card */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={8}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Link sx={{ mr: 1 }} />
                <Typography variant="h6">URL Information</Typography>
              </Box>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Original URL:
              </Typography>
              <Typography 
                variant="body1" 
                sx={{ 
                  wordBreak: 'break-all',
                  mb: 2,
                  p: 1,
                  bgcolor: 'grey.100',
                  borderRadius: 1
                }}
              >
                {analytics.originalUrl}
              </Typography>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Short URL:
              </Typography>
              <Typography 
                variant="body1" 
                color="primary"
                sx={{ 
                  p: 1,
                  bgcolor: 'primary.50',
                  borderRadius: 1
                }}
              >
                {analytics.shortUrl}
              </Typography>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="body2" color="text.secondary">
                  Status
                </Typography>
                <Chip 
                  label={analytics.isActive ? 'Active' : 'Inactive'} 
                  color={analytics.isActive ? 'success' : 'default'}
                  sx={{ mb: 2 }}
                />
                <Typography variant="body2" color="text.secondary">
                  Created: {formatDate(analytics.createdAt)}
                </Typography>
                {analytics.expiresAt && (
                  <Typography variant="body2" color="text.secondary">
                    Expires: {formatDate(analytics.expiresAt)}
                  </Typography>
                )}
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {statsCards.map((stat, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Box sx={{ color: `${stat.color}.main`, mr: 2 }}>
                    {stat.icon}
                  </Box>
                  <Box>
                    <Typography variant="h4" color={`${stat.color}.main`}>
                      {stat.value}
                    </Typography>
                    <Typography color="text.secondary" variant="body2">
                      {stat.title}
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Click History */}
      <Card>
        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
            <Visibility sx={{ mr: 1 }} />
            <Typography variant="h6">Recent Click History</Typography>
          </Box>
          
          {analytics.clickHistory.length > 0 ? (
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Timestamp</TableCell>
                    <TableCell>IP Address</TableCell>
                    <TableCell>User Agent</TableCell>
                    <TableCell>Referer</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {analytics.clickHistory.slice(0, 20).map((click, index) => (
                    <TableRow key={index}>
                      <TableCell>
                        <Typography variant="body2">
                          {formatDate(click.timestamp)}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" fontFamily="monospace">
                          {click.ip || 'Unknown'}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography 
                          variant="body2" 
                          sx={{ 
                            maxWidth: 200,
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap'
                          }}
                        >
                          {click.userAgent || 'Unknown'}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography 
                          variant="body2"
                          sx={{ 
                            maxWidth: 150,
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap'
                          }}
                        >
                          {click.referer || 'Direct'}
                        </Typography>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          ) : (
            <Typography color="text.secondary" align="center" sx={{ py: 4 }}>
              No clicks recorded yet
            </Typography>
          )}
        </CardContent>
      </Card>
      </Container>
    </Box>
  );
};

export default Analytics;