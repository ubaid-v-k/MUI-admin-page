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
import CategoryTable from '@/components/CategoryTable';
import CategoryDialog from '@/components/CategoryDialog';
import { api } from '@/services/api';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

export default function CategoriesPage() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [dialogMode, setDialogMode] = useState('add');
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [formData, setFormData] = useState({
    name: '',
    image: 'https://placeimg.com/640/480/any'
  });
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.push('/login');
      return;
    }
    fetchCategories();
  }, [user, router]);

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const data = await api.getCategories();
      setCategories(data);
      setError('');
    } catch (err) {
      setError('Failed to fetch categories');
      showSnackbar('Failed to load categories', 'error');
    }
    setLoading(false);
  };

  const showSnackbar = (message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  };

  const handleOpenDialog = (mode, item = null) => {
    setDialogMode(mode);
    if (item) {
      setFormData(item);
    } else {
      setFormData({
        name: '',
        image: 'https://placeimg.com/640/480/any'
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setFormData({
      name: '',
      image: 'https://placeimg.com/640/480/any'
    });
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      if (dialogMode === 'add') {
        await api.createCategory(formData);
        showSnackbar('Category created successfully!');
      } else {
        await api.updateCategory(formData.id, formData);
        showSnackbar('Category updated successfully!');
      }
      await fetchCategories();
      handleCloseDialog();
    } catch (err) {
      showSnackbar('Failed to save category', 'error');
      setError('Failed to save category');
    }
    setLoading(false);
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this category?')) return;
    
    setLoading(true);
    try {
      await api.deleteCategory(id);
      showSnackbar('Category deleted successfully!');
      await fetchCategories();
    } catch (err) {
      showSnackbar('Failed to delete category', 'error');
      setError('Failed to delete category');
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
              Categories Management
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Total: {categories.length} categories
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
            Add Category
          </Button>
        </Box>

        {loading && categories.length === 0 ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', p: 8 }}>
            <CircularProgress size={60} />
          </Box>
        ) : (
          <CategoryTable
            categories={categories}
            onEdit={(category) => handleOpenDialog('edit', category)}
            onDelete={handleDelete}
          />
        )}
      </Box>

      <CategoryDialog
        open={openDialog}
        onClose={handleCloseDialog}
        onSubmit={handleSubmit}
        formData={formData}
        setFormData={setFormData}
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