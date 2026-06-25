import React, { useState } from 'react';
import {
  Box, Grid, Card, CardContent, CardMedia, Typography, Button, IconButton,
  Chip, Switch, FormControlLabel, Dialog, DialogTitle, DialogContent,
  DialogActions, TextField, Select, MenuItem, InputLabel, FormControl,
  InputAdornment, Tooltip, Avatar, Fab, useTheme, alpha
} from '@mui/material';
import {
  Add, Edit, Delete, Search, FilterList, Image, Close, Save
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { MOCK_PRODUCTS, CATEGORY_LABELS } from '../../../constants/mockData';
import { Product } from '../../../types';

const schema = z.object({
  name: z.string().min(2, 'Required'),
  description: z.string().min(5, 'Required'),
  price: z.coerce.number().min(1, 'Must be > 0'),
  cost: z.coerce.number().min(0),
  category: z.string().min(1, 'Required'),
  sku: z.string().min(1, 'Required'),
  image: z.string().url('Must be a valid URL'),
});

type FormData = z.infer<typeof schema>;

export const ProductsPage: React.FC = () => {
  const theme = useTheme();
  const [search, setSearch] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [products, setProducts] = useState(MOCK_PRODUCTS);
  const [editProduct, setEditProduct] = useState<Product | null>(null);

  const { register, handleSubmit, control, reset, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema) as any,
  });

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.category.includes(search.toLowerCase())
  );

  const openAdd = () => { reset({} as FormData); setEditProduct(null); setDialogOpen(true); };
  const openEdit = (p: Product) => { reset(p as unknown as FormData); setEditProduct(p); setDialogOpen(true); };

  const toggleAvailability = (id: string) =>
    setProducts((prev: Product[]) => prev.map((p: Product) => p.id === id ? { ...p, available: !p.available } : p));

  const onSubmit = (data: FormData) => {
    if (editProduct) {
      setProducts((prev: Product[]) => prev.map((p: Product) => p.id === editProduct.id ? { ...p, ...data, category: data.category as import('../../../types').ProductCategory } : p));
    } else {
      const newProd: Product = { ...(data as any), category: data.category as import('../../../types').ProductCategory, id: Date.now().toString(), available: true, seasonal: false, tags: [] };
      setProducts((prev: Product[]) => [newProd, ...prev]);
    }
    setDialogOpen(false);
  };

  const deleteProduct = (id: string) => { setProducts((prev: Product[]) => prev.filter((p: Product) => p.id !== id)); setDeleteId(null); };

  return (
    <Box sx={{ p: { xs: 2, md: 3 } }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h5" fontWeight={800}>Product Menu</Typography>
          <Typography variant="body2" color="text.secondary">{products.length} products in catalog</Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center', flexWrap: 'wrap' }}>
          <TextField
            placeholder="Search products..."
            value={search}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearch(e.target.value)}
            size="small"
            InputProps={{ startAdornment: <InputAdornment position="start"><Search fontSize="small" /></InputAdornment>, sx: { borderRadius: 2 } }}
            sx={{ width: 220 }}
          />
          <Button variant="contained" startIcon={<Add />} onClick={openAdd}
            sx={{ background: 'linear-gradient(135deg, #C68B59 0%, #6B3A2A 100%)', borderRadius: 2 }}>
            Add Product
          </Button>
        </Box>
      </Box>

      {/* Products Grid */}
      <Grid container spacing={2.5}>
        <AnimatePresence>
          {filtered.map((product, i) => (
            <Grid item xs={12} sm={6} lg={4} xl={3} key={product.id}>
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: i * 0.04 }}
              >
                <Card sx={{ height: '100%', opacity: product.available ? 1 : 0.6 }}>
                  <Box sx={{ position: 'relative' }}>
                    <CardMedia
                      component="img" height="160" image={product.image} alt={product.name}
                      sx={{ objectFit: 'cover' }}
                    />
                    <Box sx={{ position: 'absolute', top: 8, left: 8 }}>
                      <Chip
                        label={CATEGORY_LABELS[product.category]}
                        size="small"
                        sx={{ bgcolor: alpha(theme.palette.primary.main, 0.9), color: '#fff', fontWeight: 700, fontSize: '0.65rem' }}
                      />
                    </Box>
                    {product.seasonal && (
                      <Chip label="Seasonal" size="small"
                        sx={{ position: 'absolute', top: 8, right: 8, bgcolor: '#FF6B35', color: '#fff', fontWeight: 700, fontSize: '0.65rem' }}
                      />
                    )}
                  </Box>
                  <CardContent sx={{ p: 2, pb: '12px !important' }}>
                    <Typography variant="subtitle1" fontWeight={700} gutterBottom noWrap>{product.name}</Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1.5, lineHeight: 1.5 }}>
                      {product.description.slice(0, 60)}...
                    </Typography>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                      <Box>
                        <Typography variant="h6" color="primary.main" fontWeight={800}>₱{product.price}</Typography>
                        <Typography variant="caption" color="text.secondary">Cost: ₱{product.cost}</Typography>
                      </Box>
                      <Typography variant="caption" color={product.price - product.cost > 0 ? 'success.main' : 'error.main'} fontWeight={700}>
                        {Math.round(((product.price - product.cost) / product.price) * 100)}% margin
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <FormControlLabel
                        control={<Switch checked={product.available} onChange={() => toggleAvailability(product.id)} size="small" color="success" />}
                        label={<Typography variant="caption" fontWeight={600}>{product.available ? 'Available' : 'Unavailable'}</Typography>}
                        sx={{ m: 0 }}
                      />
                      <Box>
                        <Tooltip title="Edit"><IconButton size="small" onClick={() => openEdit(product)}><Edit fontSize="small" /></IconButton></Tooltip>
                        <Tooltip title="Delete"><IconButton size="small" color="error" onClick={() => setDeleteId(product.id)}><Delete fontSize="small" /></IconButton></Tooltip>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </AnimatePresence>
      </Grid>

      {/* Add/Edit Dialog */}
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Typography variant="h6" fontWeight={700}>{editProduct ? 'Edit Product' : 'Add New Product'}</Typography>
          <IconButton onClick={() => setDialogOpen(false)}><Close /></IconButton>
        </DialogTitle>
        <DialogContent dividers>
          <Box component="form" sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, pt: 1 }}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField fullWidth label="Product Name" {...register('name')} error={!!errors.name} helperText={errors.name?.message} />
              </Grid>
              <Grid item xs={12}>
                <TextField fullWidth label="Description" multiline rows={2} {...register('description')} error={!!errors.description} helperText={errors.description?.message} />
              </Grid>
              <Grid item xs={6}>
                <TextField fullWidth label="Selling Price (₱)" type="number" {...register('price')} error={!!errors.price} helperText={errors.price?.message} />
              </Grid>
              <Grid item xs={6}>
                <TextField fullWidth label="Cost Price (₱)" type="number" {...register('cost')} error={!!errors.cost} helperText={errors.cost?.message} />
              </Grid>
              <Grid item xs={6}>
                <Controller name="category" control={control} defaultValue="" render={({ field }) => (
                  <FormControl fullWidth error={!!errors.category}>
                    <InputLabel>Category</InputLabel>
                    <Select {...field} label="Category">
                      {Object.entries(CATEGORY_LABELS).map(([k, v]) => <MenuItem key={k} value={k}>{v}</MenuItem>)}
                    </Select>
                  </FormControl>
                )} />
              </Grid>
              <Grid item xs={6}>
                <TextField fullWidth label="SKU" {...register('sku')} error={!!errors.sku} helperText={errors.sku?.message} />
              </Grid>
              <Grid item xs={12}>
                <TextField fullWidth label="Image URL" {...register('image')} error={!!errors.image} helperText={errors.image?.message}
                  InputProps={{ startAdornment: <InputAdornment position="start"><Image fontSize="small" /></InputAdornment> }}
                />
              </Grid>
            </Grid>
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 2.5, gap: 1.5 }}>
          <Button variant="outlined" onClick={() => setDialogOpen(false)} sx={{ flex: 1 }}>Cancel</Button>
          <Button variant="contained" onClick={() => handleSubmit(onSubmit as any)()} startIcon={<Save />} sx={{ flex: 2, background: 'linear-gradient(135deg, #C68B59 0%, #6B3A2A 100%)' }}>
            {editProduct ? 'Save Changes' : 'Add Product'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete Confirm */}
      <Dialog open={!!deleteId} onClose={() => setDeleteId(null)} maxWidth="xs" fullWidth>
        <DialogContent sx={{ textAlign: 'center', pt: 4, pb: 2 }}>
          <Delete sx={{ fontSize: 56, color: 'error.main', mb: 2 }} />
          <Typography variant="h6" fontWeight={700} gutterBottom>Delete Product?</Typography>
          <Typography variant="body2" color="text.secondary">This action cannot be undone.</Typography>
        </DialogContent>
        <DialogActions sx={{ p: 2.5, gap: 1.5 }}>
          <Button variant="outlined" onClick={() => setDeleteId(null)} sx={{ flex: 1 }}>Cancel</Button>
          <Button variant="contained" color="error" onClick={() => deleteId && deleteProduct(deleteId)} sx={{ flex: 1 }}>Delete</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};
