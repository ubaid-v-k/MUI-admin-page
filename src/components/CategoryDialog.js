'use client';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  CircularProgress,
  Grid,
  InputAdornment
} from '@mui/material';
import { Category, Image } from '@mui/icons-material';

export default function CategoryDialog({
  open,
  onClose,
  onSubmit,
  formData,
  setFormData,
  mode,
  loading
}) {
  const handleChange = (field) => (event) => {
    setFormData({ ...formData, [field]: event.target.value });
  };

  const isFormValid = () => {
    return formData.name?.trim();
  };

  return (
    <Dialog 
      open={open} 
      onClose={onClose} 
      maxWidth="sm" 
      fullWidth
      PaperProps={{
        elevation: 8
      }}
    >
      <DialogTitle sx={{ bgcolor: 'primary.main', color: 'white', fontWeight: 'bold' }}>
        {mode === 'add' ? '➕ Add New Category' : '✏️ Edit Category'}
      </DialogTitle>
      
      <DialogContent sx={{ mt: 2 }}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Category Name"
              value={formData.name || ''}
              onChange={handleChange('name')}
              required
              placeholder="Enter category name"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Category />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Image URL"
              value={formData.image || ''}
              onChange={handleChange('image')}
              placeholder="https://example.com/image.jpg"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Image />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>

          {formData.image && (
            <Grid item xs={12}>
              <Box
                sx={{
                  width: '100%',
                  height: 200,
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  bgcolor: 'grey.100',
                  borderRadius: 1,
                  overflow: 'hidden'
                }}
              >
                <img
                  src={formData.image}
                  alt="Preview"
                  style={{
                    maxWidth: '100%',
                    maxHeight: '100%',
                    objectFit: 'contain'
                  }}
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/200';
                  }}
                />
              </Box>
            </Grid>
          )}
        </Grid>
      </DialogContent>

      <DialogActions sx={{ p: 2, gap: 1 }}>
        <Button 
          onClick={onClose}
          variant="outlined"
          disabled={loading}
        >
          Cancel
        </Button>
        <Button 
          onClick={onSubmit} 
          variant="contained"
          disabled={loading || !isFormValid()}
          startIcon={loading && <CircularProgress size={20} />}
        >
          {loading ? 'Saving...' : mode === 'add' ? 'Create Category' : 'Update Category'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}