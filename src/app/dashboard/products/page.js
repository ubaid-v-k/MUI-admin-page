'use client';
import { useState, useEffect } from 'react';
import {
  Box,
  Button,
  Toolbar,
  Typography,
  CircularProgress,
  Alert,
  Snackbar
} from '@mui/material';
import { Add } from '@mui/icons-material';
import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import ProductTable from '@/components/ProductTable';
import ProductDialog from '@/components/ProductDialog';
import { api } from '@/services/api';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

export default function ProductsPage() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [dialogMode, setDialogMode] = useState('add');
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [formData, setFormData] = useState({
    title: '',
    price: '',
    description: '',
    categoryId: '',
    images: ['https://placeimg.com/640/480/any']
  });
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.push('/login');
      return;
    }
    fetchData();
  }, [user, router]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [productsData, categoriesData] = await Promise.all([
        api.getProducts(50),
        api.getCategories()
      ]);
      setProducts(productsData);
      setCategories(categoriesData);
      setError('');
    } catch (err) {
      setError('Failed to fetch data');
      showSnackbar('Failed to load data', 'error');
    }
    setLoading(false);
  };

  const showSnackbar = (message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  };

  const handleOpenDialog = (mode, item = null) => {
    setDialogMode(mode);
    if (item) {
      setFormData({
        ...item,
        categoryId: item.category?.id || ''
      });
    } else {
      setFormData({
        title: '',
        price: '',
        description: '',
        categoryId: '',
        images: ['https://placeimg.com/640/480/any']
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setFormData({
      title: '',
      price: '',
      description: '',
      categoryId: '',
      images: ['https://placeimg.com/640/480/any']
    });
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      if (dialogMode === 'add') {
        await api.createProduct(formData);
        showSnackbar('Product created successfully!');
      } else {
        await api.updateProduct(formData.id, formData);
        showSnackbar('Product updated successfully!');
      }
      await fetchData();
      handleCloseDialog();
    } catch (err) {
      showSnackbar('Failed to save product', 'error');
      setError('Failed to save product');
    }
    setLoading(false);
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this product?')) return;
    
    setLoading(true);
    try {
      await api.deleteProduct(id);
      showSnackbar('Product deleted successfully!');
      await fetchData();
    } catch (err) {
      showSnackbar('Failed to delete product', 'error');
      setError('Failed to delete product');
    }
    setLoading(false);
  };

  return (
    <Box sx={{ display: 'flex' }}>
      <Navbar onMenuClick={() => setDrawerOpen(!drawerOpen)} />
      <Sidebar open={drawerOpen} onClose={() => setDrawerOpen(false)} />
      
      <Box component="main" sx={{ flexGrow: 1, p: 3, bgcolor: 'grey.50', minHeight: '100vh' }}>
        <Toolbar />
        
        {error && (
          <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>
            {error}
          </Alert>
        )}
        
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Box>
            <Typography variant="h4" fontWeight="bold">
              Products Management
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Total: {products.length} products
            </Typography>
          </Box>
          <Button
            variant="contained"
            size="large"
            startIcon={<Add />}
            onClick={() => handleOpenDialog('add')}
            sx={{
              background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
              fontWeight: 'bold',
              px: 3
            }}
          >
            Add Product
          </Button>
        </Box>

        {loading && products.length === 0 ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', p: 8 }}>
            <CircularProgress size={60} />
          </Box>
        ) : (
          <ProductTable
            products={products}
            onEdit={(product) => handleOpenDialog('edit', product)}
            onDelete={handleDelete}
          />
        )}
      </Box>

      <ProductDialog
        open={openDialog}
        onClose={handleCloseDialog}
        onSubmit={handleSubmit}
        formData={formData}
        setFormData={setFormData}
        categories={categories}
        mode={dialogMode}
        loading={loading}
      />

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert 
          onClose={() => setSnackbar({ ...snackbar, open: false })} 
          severity={snackbar.severity}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}