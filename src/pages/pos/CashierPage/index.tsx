import React, { useState } from 'react';
import {
  Box, Grid, Card, CardContent, CardMedia, Typography, Button, TextField,
  IconButton, Chip, Tabs, Tab, Badge, Divider, Avatar, Dialog,
  DialogTitle, DialogContent, DialogActions, InputAdornment, Stack,
  Radio, RadioGroup, FormControlLabel, Alert, useTheme, alpha, Tooltip
} from '@mui/material';
import {
  Add, Remove, DeleteOutline, Search, LocalOffer, Receipt,
  CreditCard, QrCode2, Money, SplitscreenOutlined, PersonAdd,
  NoteAdd, ShoppingCart, CheckCircle, Close
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import { useCartStore } from '../../../store';
import { MOCK_PRODUCTS, CATEGORY_LABELS, PROMO_CODES } from '../../../constants/mockData';
import { Product } from '../../../types';

export const CashierPage: React.FC = () => {
  const theme = useTheme();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [successOpen, setSuccessOpen] = useState(false);

  const {
    items, addItem, removeItem, updateQuantity, customerName, setCustomerName,
    orderNotes, setOrderNotes, paymentMethod, setPaymentMethod,
    promoCode, promoDiscount, setPromoCode, getSubtotal, getTax,
    getServiceCharge, getTotal, clearCart,
  } = useCartStore();

  const categories = ['all', ...Array.from(new Set(MOCK_PRODUCTS.map((p) => p.category)))];

  const filtered = MOCK_PRODUCTS.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchCat = activeCategory === 'all' || p.category === activeCategory;
    return matchSearch && matchCat && p.available;
  });

  const applyPromo = () => {
    const found = PROMO_CODES.find((pc) => pc.code === promoInput.toUpperCase());
    if (!found) { setPromoError('Invalid promo code'); return; }
    if (getSubtotal() < found.minOrder) { setPromoError(`Min order ₱${found.minOrder}`); return; }
    const discount = found.type === 'percentage' ? (getSubtotal() * found.discount) / 100 : found.discount;
    setPromoCode(found.code, discount);
    setPromoError('');
  };

  const handleCheckout = () => {
    setCheckoutOpen(false);
    setSuccessOpen(true);
    setTimeout(() => { setSuccessOpen(false); clearCart(); }, 3000);
  };

  const paymentMethods = [
    { value: 'cash', label: 'Cash', icon: <Money /> },
    { value: 'card', label: 'Card', icon: <CreditCard /> },
    { value: 'qr', label: 'QR Pay', icon: <QrCode2 /> },
    { value: 'split', label: 'Split', icon: <SplitscreenOutlined /> },
  ];

  return (
    <Box sx={{ height: 'calc(100vh - 72px)', display: 'flex', overflow: 'hidden' }}>
      {/* Products Panel */}
      <Box sx={{ flex: 1, overflow: 'auto', p: 2 }}>
        {/* Search + Categories */}
        <Box sx={{ mb: 2 }}>
          <TextField
            fullWidth
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            InputProps={{
              startAdornment: <InputAdornment position="start"><Search fontSize="small" /></InputAdornment>,
              sx: { borderRadius: 3, bgcolor: 'background.paper' },
            }}
            size="small"
            sx={{ mb: 1.5 }}
          />
          <Tabs
            value={activeCategory}
            onChange={(_, v) => setActiveCategory(v)}
            variant="scrollable"
            scrollButtons="auto"
            sx={{ '& .MuiTab-root': { minWidth: 'auto', px: 2, py: 0.8, fontSize: '0.8rem', fontWeight: 600, borderRadius: 6, mx: 0.3 }, '& .MuiTabs-indicator': { display: 'none' }, '& .Mui-selected': { bgcolor: 'primary.main', color: 'white !important' } }}
          >
            {categories.map((c) => (
              <Tab key={c} value={c} label={c === 'all' ? 'All' : CATEGORY_LABELS[c] || c} />
            ))}
          </Tabs>
        </Box>

        {/* Product Grid */}
        <Grid container spacing={1.5}>
          <AnimatePresence>
            {filtered.map((product, i) => (
              <Grid item xs={6} sm={4} lg={3} key={product.id}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: i * 0.03 }}
                >
                  <ProductCard product={product} onAdd={addItem} />
                </motion.div>
              </Grid>
            ))}
          </AnimatePresence>
        </Grid>
      </Box>

      {/* Cart Panel */}
      <Box
        sx={{
          width: { xs: '100%', lg: 360 },
          display: { xs: 'none', lg: 'flex' },
          flexDirection: 'column',
          borderLeft: `1px solid ${theme.palette.divider}`,
          bgcolor: 'background.paper',
        }}
      >
        {/* Cart Header */}
        <Box sx={{ p: 2, borderBottom: `1px solid ${theme.palette.divider}` }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Badge badgeContent={items.reduce((s, i) => s + i.quantity, 0)} color="primary">
                <ShoppingCart />
              </Badge>
              <Typography variant="h6" fontWeight={700}>Order</Typography>
            </Box>
            {items.length > 0 && (
              <Tooltip title="Clear cart">
                <IconButton size="small" color="error" onClick={clearCart}><DeleteOutline fontSize="small" /></IconButton>
              </Tooltip>
            )}
          </Box>

          {/* Customer + Notes */}
          <Stack spacing={1}>
            <TextField
              placeholder="Customer name (optional)"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              size="small" fullWidth
              InputProps={{ startAdornment: <InputAdornment position="start"><PersonAdd fontSize="small" /></InputAdornment>, sx: { borderRadius: 2 } }}
            />
            <TextField
              placeholder="Order notes..."
              value={orderNotes}
              onChange={(e) => setOrderNotes(e.target.value)}
              size="small" fullWidth
              InputProps={{ startAdornment: <InputAdornment position="start"><NoteAdd fontSize="small" /></InputAdornment>, sx: { borderRadius: 2 } }}
            />
          </Stack>
        </Box>

        {/* Cart Items */}
        <Box sx={{ flex: 1, overflow: 'auto', p: 2 }}>
          {items.length === 0 ? (
            <Box sx={{ textAlign: 'center', py: 6, color: 'text.secondary' }}>
              <ShoppingCart sx={{ fontSize: 48, opacity: 0.3, mb: 1 }} />
              <Typography variant="body2">Cart is empty</Typography>
              <Typography variant="caption">Add products to start an order</Typography>
            </Box>
          ) : (
            <Stack spacing={1.5}>
              <AnimatePresence>
                {items.map((item) => (
                  <motion.div key={item.product.id} layout initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                    <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center', p: 1.5, bgcolor: alpha(theme.palette.primary.main, 0.05), borderRadius: 2 }}>
                      <Avatar src={item.product.image} sx={{ width: 40, height: 40, borderRadius: 1.5 }} />
                      <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Typography variant="body2" fontWeight={700} noWrap>{item.product.name}</Typography>
                        <Typography variant="caption" color="primary.main" fontWeight={700}>₱{item.product.price}</Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <IconButton size="small" onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          sx={{ bgcolor: 'background.paper', width: 26, height: 26 }}>
                          <Remove sx={{ fontSize: 14 }} />
                        </IconButton>
                        <Typography variant="body2" fontWeight={700} sx={{ minWidth: 20, textAlign: 'center' }}>{item.quantity}</Typography>
                        <IconButton size="small" onClick={() => addItem(item.product)}
                          sx={{ bgcolor: 'primary.main', color: '#fff', width: 26, height: 26, '&:hover': { bgcolor: 'primary.dark' } }}>
                          <Add sx={{ fontSize: 14 }} />
                        </IconButton>
                      </Box>
                      <Typography variant="body2" fontWeight={700} sx={{ minWidth: 60, textAlign: 'right' }}>
                        ₱{(item.product.price * item.quantity).toLocaleString()}
                      </Typography>
                    </Box>
                  </motion.div>
                ))}
              </AnimatePresence>
            </Stack>
          )}
        </Box>

        {/* Promo Code */}
        <Box sx={{ px: 2, pb: 1 }}>
          <Box sx={{ display: 'flex', gap: 1, mb: 0.5 }}>
            <TextField
              placeholder="Promo code"
              value={promoInput}
              onChange={(e) => { setPromoInput(e.target.value); setPromoError(''); }}
              size="small" sx={{ flex: 1, '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
              InputProps={{ startAdornment: <InputAdornment position="start"><LocalOffer sx={{ fontSize: 16 }} /></InputAdornment> }}
            />
            <Button variant="outlined" size="small" onClick={applyPromo} sx={{ px: 2, borderRadius: 2 }}>Apply</Button>
          </Box>
          {promoError && <Typography variant="caption" color="error">{promoError}</Typography>}
          {promoCode && <Chip label={`${promoCode} applied`} size="small" onDelete={() => setPromoCode('', 0)} color="success" sx={{ mt: 0.5 }} />}
        </Box>

        {/* Totals */}
        <Box sx={{ p: 2, borderTop: `1px solid ${theme.palette.divider}` }}>
          <Stack spacing={0.8} sx={{ mb: 2 }}>
            {[
              { label: 'Subtotal', value: getSubtotal() },
              { label: 'Tax (12%)', value: getTax() },
              { label: 'Service (5%)', value: getServiceCharge() },
              ...(promoDiscount > 0 ? [{ label: `Promo (${promoCode})`, value: -promoDiscount }] : []),
            ].map((row) => (
              <Box key={row.label} sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="body2" color="text.secondary">{row.label}</Typography>
                <Typography variant="body2" fontWeight={600} color={row.value < 0 ? 'success.main' : 'text.primary'}>
                  {row.value < 0 ? '-' : ''}₱{Math.abs(row.value).toFixed(2)}
                </Typography>
              </Box>
            ))}
            <Divider />
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="h6" fontWeight={800}>Total</Typography>
              <Typography variant="h6" fontWeight={800} color="primary.main">₱{getTotal().toFixed(2)}</Typography>
            </Box>
          </Stack>

          <Button
            fullWidth variant="contained" size="large"
            disabled={items.length === 0}
            startIcon={<Receipt />}
            onClick={() => setCheckoutOpen(true)}
            sx={{
              py: 1.5, borderRadius: 3,
              background: 'linear-gradient(135deg, #C68B59 0%, #6B3A2A 100%)',
              '&:hover': { background: 'linear-gradient(135deg, #D4A77A 0%, #8B4A35 100%)' },
              '&:disabled': { opacity: 0.4 },
            }}
          >
            Charge ₱{getTotal().toFixed(2)}
          </Button>
        </Box>
      </Box>

      {/* Checkout Dialog */}
      <Dialog open={checkoutOpen} onClose={() => setCheckoutOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6" fontWeight={700}>Select Payment Method</Typography>
          <IconButton onClick={() => setCheckoutOpen(false)}><Close /></IconButton>
        </DialogTitle>
        <DialogContent dividers>
          <Grid container spacing={2} sx={{ mb: 3 }}>
            {paymentMethods.map((pm) => (
              <Grid item xs={6} key={pm.value}>
                <Card
                  onClick={() => setPaymentMethod(pm.value as any)}
                  sx={{
                    p: 2.5, textAlign: 'center', cursor: 'pointer',
                    border: `2px solid ${paymentMethod === pm.value ? theme.palette.primary.main : theme.palette.divider}`,
                    bgcolor: paymentMethod === pm.value ? alpha(theme.palette.primary.main, 0.08) : 'background.paper',
                    transition: 'all 0.2s',
                  }}
                >
                  <Box sx={{ color: paymentMethod === pm.value ? 'primary.main' : 'text.secondary', mb: 1, fontSize: 32 }}>
                    {pm.icon}
                  </Box>
                  <Typography variant="body2" fontWeight={700}>{pm.label}</Typography>
                </Card>
              </Grid>
            ))}
          </Grid>

          {paymentMethod === 'cash' && (
            <TextField fullWidth label="Cash Received" type="number" InputProps={{ startAdornment: <InputAdornment position="start">₱</InputAdornment> }} />
          )}
          {paymentMethod === 'qr' && (
            <Box sx={{ textAlign: 'center', p: 3 }}>
              <Box sx={{ width: 160, height: 160, mx: 'auto', bgcolor: 'grey.200', borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <QrCode2 sx={{ fontSize: 120, color: 'grey.600' }} />
              </Box>
              <Typography variant="caption" color="text.secondary" sx={{ mt: 2, display: 'block' }}>
                Scan to pay ₱{getTotal().toFixed(2)}
              </Typography>
            </Box>
          )}

          <Box sx={{ mt: 2, p: 2, bgcolor: alpha(theme.palette.primary.main, 0.06), borderRadius: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="body1" fontWeight={600}>Total to Charge</Typography>
              <Typography variant="h5" fontWeight={800} color="primary.main">₱{getTotal().toFixed(2)}</Typography>
            </Box>
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 2.5, gap: 1.5 }}>
          <Button variant="outlined" onClick={() => setCheckoutOpen(false)} sx={{ flex: 1, py: 1.5 }}>Cancel</Button>
          <Button
            variant="contained" onClick={handleCheckout} sx={{ flex: 2, py: 1.5, background: 'linear-gradient(135deg, #C68B59 0%, #6B3A2A 100%)' }}
            startIcon={<CheckCircle />}
          >
            Confirm Payment
          </Button>
        </DialogActions>
      </Dialog>

      {/* Success Dialog */}
      <Dialog open={successOpen} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: 4, textAlign: 'center', p: 3 } }}>
        <motion.div animate={{ scale: [0.8, 1.1, 1] }} transition={{ duration: 0.5 }}>
          <CheckCircle sx={{ fontSize: 80, color: 'success.main', mb: 2 }} />
        </motion.div>
        <Typography variant="h5" fontWeight={800} gutterBottom>Payment Successful!</Typography>
        <Typography variant="body2" color="text.secondary">Order has been sent to the kitchen</Typography>
      </Dialog>
    </Box>
  );
};

const ProductCard: React.FC<{ product: Product; onAdd: (p: Product) => void }> = ({ product, onAdd }) => {
  const theme = useTheme();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    onAdd(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 600);
  };

  return (
    <Card
      onClick={handleAdd}
      sx={{
        cursor: 'pointer', height: '100%',
        border: `2px solid ${added ? theme.palette.primary.main : 'transparent'}`,
        transition: 'all 0.2s',
        '&:hover': { boxShadow: 6, transform: 'translateY(-2px)' },
        '&:active': { transform: 'scale(0.97)' },
      }}
    >
      <CardMedia component="img" height="100" image={product.image} alt={product.name} sx={{ objectFit: 'cover' }} />
      <CardContent sx={{ p: 1.5, pb: '12px !important' }}>
        <Typography variant="body2" fontWeight={700} gutterBottom noWrap sx={{ fontSize: '0.78rem' }}>
          {product.name}
        </Typography>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="body2" color="primary.main" fontWeight={800}>₱{product.price}</Typography>
          {added && <Chip label="Added!" size="small" color="success" sx={{ height: 18, fontSize: '0.6rem' }} />}
        </Box>
      </CardContent>
    </Card>
  );
};
