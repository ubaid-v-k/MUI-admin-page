'use client';
import { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Toolbar,
  Grid,
  CircularProgress,
  Alert,
  CardMedia,
  Button
} from '@mui/material';
import {
  Inventory,
  Category,
  TrendingUp,
  AttachMoney
} from '@mui/icons-material';
import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import { api } from '@/services/api';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [stats, setStats] = useState({ products: 0, categories: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.push('/login');
      return;
    }
    fetchStats();
  }, [user, router]);

  const fetchStats = async () => {
    setLoading(true);
    try {
      const [products, categories] = await Promise.all([
        api.getProducts(100),
        api.getCategories()
      ]);
      setStats({ products: products.length, categories: categories.length });
      setError('');
    } catch (error) {
      setError('Failed to fetch statistics');
      console.error('Failed to fetch stats:', error);
    }
    setLoading(false);
  };

  const statCards = [
    {
      title: 'Total Products',
      value: stats.products,
      icon: <Inventory sx={{ fontSize: 40 }} />,
      color: '#667eea',
      bgColor: '#e8eaf6',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80'},
    {
      title: 'Total Categories',
      value: stats.categories,
      icon: <Category sx={{ fontSize: 40 }} />,
      color: '#764ba2',
      bgColor: '#f3e5f5',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80'
    },
    {
      title: 'Revenue',
      value: '$12,345',
      icon: <AttachMoney sx={{ fontSize: 40 }} />,
      color: '#43a047',
      bgColor: '#e8f5e9',
      image: 'https://images.unsplash.com/photo-1554224154-22dec7ec8818?auto=format&fit=crop&w=800&q=80'
    },
    {
  title: 'Growth',
  value: '+23%',
  icon: <TrendingUp sx={{ fontSize: 40 }} />,
  color: '#fb8c00',
  bgColor: '#fff3e0',
  image: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=900&q=80'
}

  ];

  return (
    <Box sx={{ display: 'flex' }}>
      <Navbar onMenuClick={() => setDrawerOpen(!drawerOpen)} />
      <Sidebar open={drawerOpen} onClose={() => setDrawerOpen(false)} />

      <Box
        component="main"
        sx={{ flexGrow: 1, p: 3, bgcolor: 'grey.50', minHeight: '100vh' }}
      >
        <Toolbar />

        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        <Typography variant="h4" gutterBottom fontWeight="bold" sx={{ mb: 3 }}>
          Dashboard Overview
        </Typography>

        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', p: 8 }}>
            <CircularProgress size={60} />
          </Box>
        ) : (
          <Grid container spacing={3}>
            {statCards.map((card, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Card
                  elevation={4}
                  sx={{
                    height: '100%',
                    transition: '0.3s',
                    borderRadius: 3,
                    overflow: 'hidden',
                    '&:hover': {
                      transform: 'translateY(-6px)',
                      boxShadow: 8
                    }
                  }}
                >
                  <CardMedia
                    component="img"
                    height="120"
                    image={card.image}
                    alt={card.title}
                    sx={{ objectFit: 'cover' }}
                  />

                  <CardContent>
                    <Box
                      sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                      }}
                    >
                      <Box>
                        <Typography
                          color="text.secondary"
                          variant="body2"
                          gutterBottom
                        >
                          {card.title}
                        </Typography>

                        <Typography
                          variant="h4"
                          fontWeight="bold"
                          sx={{ color: card.color }}
                        >
                          {card.value}
                        </Typography>
                      </Box>

                      <Box
                        sx={{
                          bgcolor: card.bgColor,
                          color: card.color,
                          p: 1.5,
                          borderRadius: 2,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        {card.icon}
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}

        <Box sx={{ mt: 5 }}>
          <Card elevation={4} sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography variant="h5" gutterBottom fontWeight="bold">
                Welcome to Admin Dashboard 👋
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Manage your products and categories efficiently. Navigate using
                the sidebar.
              </Typography>

              <Button variant="contained" size="large" sx={{ borderRadius: 2 }}>
                Explore More
              </Button>
            </CardContent>
          </Card>
        </Box>
      </Box>
    </Box>
  );
}
