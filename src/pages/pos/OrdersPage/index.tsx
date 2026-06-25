import React, { useState } from 'react';
import {
  Box, Tabs, Tab, Card, CardContent, Typography, Grid, Chip, Avatar,
  IconButton, Stack, Button, Badge, Divider, useTheme, alpha
} from '@mui/material';
import {
  Pending, LocalFireDepartment, CheckCircle, Cancel, AccessTime,
  MoreVert, Receipt, Phone, ExpandMore
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';

const STATUS_CONFIG = {
  pending: { label: 'Pending', color: '#F4A261', icon: <Pending />, bgColor: 'rgba(244,162,97,0.12)' },
  preparing: { label: 'Preparing', color: '#457B9D', icon: <LocalFireDepartment />, bgColor: 'rgba(69,123,157,0.12)' },
  ready: { label: 'Ready', color: '#2A9D8F', icon: <CheckCircle />, bgColor: 'rgba(42,157,143,0.12)' },
  completed: { label: 'Completed', color: '#2D6A4F', icon: <CheckCircle />, bgColor: 'rgba(45,106,79,0.12)' },
  cancelled: { label: 'Cancelled', color: '#E63946', icon: <Cancel />, bgColor: 'rgba(230,57,70,0.12)' },
};

const MOCK_ORDERS = [
  { id: 'ORD-001', number: '#001', customer: 'Sofia Lim', items: ['Caramel Cloud Latte x2', 'Butter Croissant x1'], total: 365, status: 'pending', time: '2 min ago', payment: 'cash', avatar: 'SL', table: 3 },
  { id: 'ORD-002', number: '#002', customer: 'Marco Torres', items: ['Nitro Cold Brew x1', 'Iced Brown Sugar x1'], total: 315, status: 'preparing', time: '8 min ago', payment: 'card', avatar: 'MT', table: null },
  { id: 'ORD-003', number: '#003', customer: 'Ria Garcia', items: ['Signature Espresso x2', 'Avocado Toast x1'], total: 355, status: 'ready', time: '15 min ago', payment: 'qr', avatar: 'RG', table: 7 },
  { id: 'ORD-004', number: '#004', customer: 'Diego Cruz', items: ['Matcha Ceremonial Latte x1'], total: 155, status: 'completed', time: '25 min ago', payment: 'cash', avatar: 'DC', table: null },
  { id: 'ORD-005', number: '#005', customer: 'Ana Reyes', items: ['Honey Oat Cappuccino x3'], total: 405, status: 'cancelled', time: '30 min ago', payment: 'card', avatar: 'AR', table: 2 },
  { id: 'ORD-006', number: '#006', customer: 'Walk-in', items: ['Jasmine Pearl Tea x2', 'Butter Croissant x2'], total: 300, status: 'pending', time: '1 min ago', payment: 'cash', avatar: 'WI', table: 5 },
];

const statusTabs = ['all', 'pending', 'preparing', 'ready', 'completed', 'cancelled'];
const statusCounts = { all: MOCK_ORDERS.length, pending: 2, preparing: 1, ready: 1, completed: 1, cancelled: 1 };

export const OrdersPage: React.FC = () => {
  const theme = useTheme();
  const [activeTab, setActiveTab] = useState('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = activeTab === 'all' ? MOCK_ORDERS : MOCK_ORDERS.filter((o) => o.status === activeTab);

  const getNextStatus = (current: string) => {
    const flow: Record<string, string> = { pending: 'preparing', preparing: 'ready', ready: 'completed' };
    return flow[current];
  };

  return (
    <Box sx={{ p: { xs: 2, md: 3 } }}>
      {/* Status Summary Cards */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        {Object.entries(STATUS_CONFIG).map(([status, config]) => (
          <Grid item xs={6} sm={4} md={2.4} key={status}>
            <Card
              onClick={() => setActiveTab(status)}
              sx={{
                cursor: 'pointer', p: 2, textAlign: 'center',
                border: `2px solid ${activeTab === status ? config.color : 'transparent'}`,
                transition: 'all 0.2s',
                '&:hover': { borderColor: config.color },
              }}
            >
              <Box sx={{ color: config.color, mb: 0.5 }}>{config.icon}</Box>
              <Typography variant="h5" fontWeight={800}>{statusCounts[status as keyof typeof statusCounts] || 0}</Typography>
              <Typography variant="caption" color="text.secondary">{config.label}</Typography>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Tabs */}
      <Tabs
        value={activeTab}
        onChange={(_, v) => setActiveTab(v)}
        variant="scrollable"
        scrollButtons="auto"
        sx={{ mb: 3, '& .MuiTabs-indicator': { height: 3, borderRadius: 2 } }}
      >
        {statusTabs.map((s) => (
          <Tab
            key={s}
            value={s}
            label={
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                {s === 'all' ? 'All Orders' : STATUS_CONFIG[s as keyof typeof STATUS_CONFIG]?.label}
                <Chip
                  label={statusCounts[s as keyof typeof statusCounts] || 0}
                  size="small"
                  sx={{ height: 18, fontSize: '0.65rem', fontWeight: 700 }}
                />
              </Box>
            }
          />
        ))}
      </Tabs>

      {/* Order Cards */}
      <Grid container spacing={2}>
        <AnimatePresence>
          {filtered.map((order, i) => {
            const config = STATUS_CONFIG[order.status as keyof typeof STATUS_CONFIG];
            const isExpanded = expandedId === order.id;
            const nextStatus = getNextStatus(order.status);

            return (
              <Grid item xs={12} sm={6} xl={4} key={order.id}>
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Card sx={{ border: `1px solid ${alpha(config.color, 0.3)}`, height: '100%' }}>
                    <CardContent sx={{ p: 2.5 }}>
                      {/* Header */}
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                          <Avatar sx={{ bgcolor: config.bgColor, color: config.color, width: 40, height: 40, fontWeight: 700, fontSize: '0.8rem' }}>
                            {order.avatar}
                          </Avatar>
                          <Box>
                            <Typography variant="subtitle2" fontWeight={700}>{order.customer}</Typography>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                              <AccessTime sx={{ fontSize: 12, color: 'text.secondary' }} />
                              <Typography variant="caption" color="text.secondary">{order.time}</Typography>
                              {order.table && (
                                <Chip label={`Table ${order.table}`} size="small" sx={{ height: 16, fontSize: '0.6rem', ml: 0.5 }} />
                              )}
                            </Box>
                          </Box>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Chip
                            label={config.label}
                            size="small"
                            sx={{ bgcolor: config.bgColor, color: config.color, fontWeight: 700, fontSize: '0.7rem' }}
                          />
                          <IconButton size="small"><MoreVert fontSize="small" /></IconButton>
                        </Box>
                      </Box>

                      {/* Order Info */}
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.5 }}>
                        <Typography variant="h6" fontWeight={800} color="primary.main">{order.number}</Typography>
                        <Typography variant="h6" fontWeight={800}>₱{order.total}</Typography>
                      </Box>

                      {/* Items Preview */}
                      <Stack spacing={0.3} sx={{ mb: 2 }}>
                        {(isExpanded ? order.items : order.items.slice(0, 2)).map((item) => (
                          <Typography key={item} variant="caption" color="text.secondary">• {item}</Typography>
                        ))}
                        {!isExpanded && order.items.length > 2 && (
                          <Typography variant="caption" color="primary.main" sx={{ cursor: 'pointer' }}
                            onClick={() => setExpandedId(order.id)}>
                            +{order.items.length - 2} more
                          </Typography>
                        )}
                      </Stack>

                      <Divider sx={{ mb: 2 }} />

                      <Box sx={{ display: 'flex', gap: 1 }}>
                        <Button
                          size="small" variant="outlined" startIcon={<Receipt />}
                          sx={{ flex: 1, borderRadius: 2, fontSize: '0.75rem' }}
                        >
                          Receipt
                        </Button>
                        {nextStatus && (
                          <Button
                            size="small" variant="contained"
                            sx={{
                              flex: 2, borderRadius: 2, fontSize: '0.75rem',
                              bgcolor: config.color, '&:hover': { opacity: 0.9 },
                            }}
                          >
                            Mark {STATUS_CONFIG[nextStatus as keyof typeof STATUS_CONFIG]?.label}
                          </Button>
                        )}
                        {order.status === 'pending' && (
                          <IconButton size="small" color="error"><Cancel fontSize="small" /></IconButton>
                        )}
                      </Box>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            );
          })}
        </AnimatePresence>
      </Grid>
    </Box>
  );
};
