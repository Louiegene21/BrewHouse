import React, { useState } from 'react';
import {
  Box, Card, CardContent, Typography, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Chip, IconButton, LinearProgress,
  Button, TextField, InputAdornment, Grid, Avatar, Dialog, DialogTitle,
  DialogContent, DialogActions, Alert, Stack, useTheme, alpha
} from '@mui/material';
import { Search, Add, Edit, Warning, CheckCircle, Inventory2, Close } from '@mui/icons-material';
import { motion } from 'framer-motion';
import { MOCK_INGREDIENTS } from '../../../constants/mockData';

export const InventoryPage: React.FC = () => {
  const theme = useTheme();
  const [search, setSearch] = useState('');
  const [restockId, setRestockId] = useState<string | null>(null);
  const [restockQty, setRestockQty] = useState('');

  const filtered = MOCK_INGREDIENTS.filter((i) =>
    i.name.toLowerCase().includes(search.toLowerCase()) || i.category.toLowerCase().includes(search.toLowerCase())
  );

  const lowStock = MOCK_INGREDIENTS.filter((i) => i.currentStock < i.minimumStock);

  const getStockStatus = (current: number, min: number) => {
    const ratio = current / min;
    if (ratio < 1) return { label: 'Low Stock', color: '#E63946', severity: 'error' as const };
    if (ratio < 1.5) return { label: 'Warning', color: '#F4A261', severity: 'warning' as const };
    return { label: 'Good', color: '#2A9D8F', severity: 'success' as const };
  };

  return (
    <Box sx={{ p: { xs: 2, md: 3 } }}>
      {/* Alert */}
      {lowStock.length > 0 && (
        <Alert
          severity="warning"
          icon={<Warning />}
          sx={{ mb: 3, borderRadius: 2 }}
          action={<Button size="small" color="inherit" variant="outlined">Order Now</Button>}
        >
          <strong>{lowStock.length} ingredients</strong> are below minimum stock level — {lowStock.map((i) => i.name).join(', ')}
        </Alert>
      )}

      {/* Stat Cards */}
      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        {[
          { label: 'Total Items', value: MOCK_INGREDIENTS.length, icon: <Inventory2 />, color: '#457B9D' },
          { label: 'Low Stock', value: lowStock.length, icon: <Warning />, color: '#E63946' },
          { label: 'Healthy Stock', value: MOCK_INGREDIENTS.length - lowStock.length, icon: <CheckCircle />, color: '#2A9D8F' },
          { label: 'Est. Value', value: '₱24,800', icon: <Inventory2 />, color: '#C68B59', isString: true },
        ].map((card, i) => (
          <Grid item xs={6} md={3} key={card.label}>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
              <Card sx={{ p: 2.5 }}>
                <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                  <Box sx={{ p: 1.5, bgcolor: alpha(card.color, 0.12), color: card.color, borderRadius: 2 }}>{card.icon}</Box>
                  <Box>
                    <Typography variant="h5" fontWeight={800}>{card.isString ? card.value : card.value}</Typography>
                    <Typography variant="caption" color="text.secondary">{card.label}</Typography>
                  </Box>
                </Box>
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>

      {/* Table Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2, flexWrap: 'wrap', gap: 2 }}>
        <TextField
          placeholder="Search ingredients..."
          value={search}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearch(e.target.value)}
          size="small"
          InputProps={{ startAdornment: <InputAdornment position="start"><Search fontSize="small" /></InputAdornment>, sx: { borderRadius: 2 } }}
          sx={{ width: 280 }}
        />
        <Button variant="contained" startIcon={<Add />}
          sx={{ background: 'linear-gradient(135deg, #C68B59 0%, #6B3A2A 100%)', borderRadius: 2 }}>
          Add Ingredient
        </Button>
      </Box>

      {/* Inventory Table */}
      <Card>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ '& th': { fontWeight: 700, bgcolor: alpha(theme.palette.primary.main, 0.05) } }}>
                <TableCell>Ingredient</TableCell>
                <TableCell>Category</TableCell>
                <TableCell>Current Stock</TableCell>
                <TableCell>Min Stock</TableCell>
                <TableCell>Stock Level</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Last Restocked</TableCell>
                <TableCell align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filtered.map((item, i) => {
                const status = getStockStatus(item.currentStock, item.minimumStock);
                const pct = Math.min((item.currentStock / (item.minimumStock * 2)) * 100, 100);
                return (
                  <TableRow
                    key={item.id}
                    sx={{ '&:last-child td': { border: 0 }, '&:hover': { bgcolor: alpha(theme.palette.primary.main, 0.03) } }}
                  >
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Avatar sx={{ bgcolor: alpha(status.color, 0.15), color: status.color, width: 36, height: 36, fontSize: '0.8rem', fontWeight: 700 }}>
                          {item.name.slice(0, 2).toUpperCase()}
                        </Avatar>
                        <Typography variant="body2" fontWeight={700}>{item.name}</Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Chip label={item.category} size="small" variant="outlined" sx={{ fontSize: '0.7rem' }} />
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" fontWeight={600}>{item.currentStock} {item.unit}</Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color="text.secondary">{item.minimumStock} {item.unit}</Typography>
                    </TableCell>
                    <TableCell sx={{ width: 140 }}>
                      <LinearProgress
                        variant="determinate"
                        value={pct}
                        sx={{
                          height: 6, borderRadius: 3,
                          bgcolor: alpha(status.color, 0.15),
                          '& .MuiLinearProgress-bar': { bgcolor: status.color, borderRadius: 3 },
                        }}
                      />
                      <Typography variant="caption" color="text.secondary">{Math.round(pct)}% of safe level</Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={status.label}
                        size="small"
                        sx={{ bgcolor: alpha(status.color, 0.12), color: status.color, fontWeight: 700, fontSize: '0.7rem' }}
                      />
                    </TableCell>
                    <TableCell>
                      <Typography variant="caption" color="text.secondary">
                        {item.lastRestocked.toLocaleDateString()}
                      </Typography>
                    </TableCell>
                    <TableCell align="center">
                      <Stack direction="row" spacing={0.5} justifyContent="center">
                        <Button
                          size="small" variant="outlined" sx={{ borderRadius: 2, fontSize: '0.7rem', px: 1.5 }}
                          onClick={() => setRestockId(item.id)}
                        >
                          Restock
                        </Button>
                        <IconButton size="small"><Edit fontSize="small" /></IconButton>
                      </Stack>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>

      {/* Restock Dialog */}
      <Dialog open={!!restockId} onClose={() => setRestockId(null)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Typography variant="h6" fontWeight={700}>Restock Item</Typography>
          <IconButton onClick={() => setRestockId(null)}><Close /></IconButton>
        </DialogTitle>
        <DialogContent sx={{ pt: '20px !important' }}>
          {restockId && (() => {
            const item = MOCK_INGREDIENTS.find((i) => i.id === restockId);
            return item ? (
              <Stack spacing={2.5}>
                <Alert severity="info">Current stock: <strong>{item.currentStock} {item.unit}</strong></Alert>
                <TextField
                  fullWidth label={`Quantity to Add (${item.unit})`}
                  type="number" value={restockQty}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setRestockQty(e.target.value)}
                  inputProps={{ min: 0 }}
                />
                <TextField fullWidth label="Supplier" defaultValue="Select Supplier" />
                <TextField fullWidth label="Purchase Price" type="number" InputProps={{ startAdornment: <InputAdornment position="start">₱</InputAdornment> }} />
              </Stack>
            ) : null;
          })()}
        </DialogContent>
        <DialogActions sx={{ p: 2.5, gap: 1.5 }}>
          <Button variant="outlined" onClick={() => setRestockId(null)} sx={{ flex: 1 }}>Cancel</Button>
          <Button variant="contained" onClick={() => setRestockId(null)} sx={{ flex: 2, background: 'linear-gradient(135deg, #C68B59 0%, #6B3A2A 100%)' }}>
            Confirm Restock
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};
