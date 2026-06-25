import React from 'react';
import {
  Box, Grid, Card, CardContent, Typography, Avatar, Chip, Divider,
  LinearProgress, List, ListItem, ListItemAvatar, ListItemText, useTheme, alpha
} from '@mui/material';
import {
  TrendingUp, TrendingDown, ShoppingBag, AttachMoney, Receipt,
  Warning, MoreHoriz, LocalCafe
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend
} from 'recharts';
import { MOCK_SALES_DATA, MONTHLY_DATA, MOCK_DASHBOARD_STATS, MOCK_PRODUCTS } from '../../../constants/mockData';

const statCards = [
  {
    label: "Today's Sales",
    value: '₱24,500',
    change: '+12.5%',
    positive: true,
    icon: <AttachMoney />,
    color: '#C68B59',
    bg: 'rgba(198,139,89,0.12)',
    sub: '173 orders today',
  },
  {
    label: 'Weekly Revenue',
    value: '₱133,400',
    change: '+8.2%',
    positive: true,
    icon: <TrendingUp />,
    color: '#2A9D8F',
    bg: 'rgba(42,157,143,0.12)',
    sub: 'vs. last week',
  },
  {
    label: 'Monthly Revenue',
    value: '₱528,000',
    change: '+15.3%',
    positive: true,
    icon: <ShoppingBag />,
    color: '#457B9D',
    bg: 'rgba(69,123,157,0.12)',
    sub: 'December 2024',
  },
  {
    label: 'Pending Orders',
    value: '8',
    change: '-3',
    positive: false,
    icon: <Receipt />,
    color: '#E63946',
    bg: 'rgba(230,57,70,0.12)',
    sub: '3 low stock alerts',
  },
];

const CATEGORY_COLORS = ['#C68B59', '#2A9D8F', '#457B9D', '#E63946', '#D4AF37', '#9B5DE5'];

const categoryData = [
  { name: 'Lattes', value: 38 },
  { name: 'Espresso', value: 24 },
  { name: 'Cold Brew', value: 19 },
  { name: 'Tea', value: 9 },
  { name: 'Pastries', value: 7 },
  { name: 'Merch', value: 3 },
];

export const DashboardPage: React.FC = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  return (
    <Box sx={{ p: { xs: 2, md: 3 } }}>
      {/* Stat Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        {statCards.map((card, i) => (
          <Grid item xs={12} sm={6} xl={3} key={card.label}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card sx={{ height: '100%' }}>
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                    <Box sx={{ p: 1.5, bgcolor: card.bg, borderRadius: 2, color: card.color, display: 'flex', alignItems: 'center' }}>
                      {card.icon}
                    </Box>
                    <Chip
                      icon={card.positive ? <TrendingUp sx={{ fontSize: '14px !important' }} /> : <TrendingDown sx={{ fontSize: '14px !important' }} />}
                      label={card.change}
                      size="small"
                      sx={{
                        bgcolor: card.positive ? alpha('#2A9D8F', 0.12) : alpha('#E63946', 0.12),
                        color: card.positive ? '#2A9D8F' : '#E63946',
                        fontWeight: 700, fontSize: '0.75rem',
                      }}
                    />
                  </Box>
                  <Typography variant="h4" fontWeight={800} gutterBottom>{card.value}</Typography>
                  <Typography variant="body2" color="text.secondary" fontWeight={600}>{card.label}</Typography>
                  <Typography variant="caption" color="text.secondary">{card.sub}</Typography>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3}>
        {/* Sales Chart */}
        <Grid item xs={12} lg={8}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <Card sx={{ height: '100%' }}>
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                  <Box>
                    <Typography variant="h6" fontWeight={700}>Weekly Sales</Typography>
                    <Typography variant="caption" color="text.secondary">Revenue overview for this week</Typography>
                  </Box>
                  <Chip label="This Week" size="small" variant="outlined" />
                </Box>
                <ResponsiveContainer width="100%" height={280}>
                  <AreaChart data={MOCK_SALES_DATA}>
                    <CartesianGrid strokeDasharray="3 3" stroke={isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'} />
                    <XAxis dataKey="date" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={(v) => `₱${(v / 1000).toFixed(0)}k`} />
                    <Tooltip
                      contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 8px 32px rgba(0,0,0,0.15)', background: isDark ? '#1C1209' : '#fff' }}
                      formatter={(v: unknown) => [`₱${Number(v).toLocaleString()}`, 'Revenue']}
                    />
                    <Area type="monotone" dataKey="revenue" stroke="#C68B59" strokeWidth={3} fill="rgba(198,139,89,0.2)" />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

        {/* Category Pie */}
        <Grid item xs={12} lg={4}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
            <Card sx={{ height: '100%' }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" fontWeight={700} gutterBottom>Sales by Category</Typography>
                <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 2 }}>
                  Product category breakdown
                </Typography>
                <ResponsiveContainer width="100%" height={220}>
                  <PieChart>
                    <Pie data={categoryData} cx="50%" cy="50%" innerRadius={55} outerRadius={90} paddingAngle={3} dataKey="value">
                      {categoryData.map((_, i) => (
                        <Cell key={i} fill={CATEGORY_COLORS[i % CATEGORY_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(v: unknown) => [`${v}%`, 'Share']} />
                  </PieChart>
                </ResponsiveContainer>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 1 }}>
                  {categoryData.map((cat, i) => (
                    <Box key={cat.name} sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: CATEGORY_COLORS[i] }} />
                      <Typography variant="caption" color="text.secondary">{cat.name} {cat.value}%</Typography>
                    </Box>
                  ))}
                </Box>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

        {/* Monthly Bar Chart */}
        <Grid item xs={12} lg={7}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
            <Card>
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                  <Box>
                    <Typography variant="h6" fontWeight={700}>Monthly Revenue</Typography>
                    <Typography variant="caption" color="text.secondary">Full year 2024 overview</Typography>
                  </Box>
                  <Typography variant="h6" fontWeight={800} color="primary.main">₱4.2M</Typography>
                </Box>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={MONTHLY_DATA} barSize={18}>
                    <CartesianGrid strokeDasharray="3 3" stroke={isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'} />
                    <XAxis dataKey="month" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `₱${(v / 1000).toFixed(0)}k`} />
                    <Tooltip
                      contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 8px 32px rgba(0,0,0,0.15)', background: isDark ? '#1C1209' : '#fff' }}
                      formatter={(v: unknown) => [`₱${Number(v).toLocaleString()}`, 'Revenue']}
                    />
                    <Bar dataKey="revenue" fill="#C68B59" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

        {/* Best Sellers */}
        <Grid item xs={12} lg={5}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
            <Card>
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                  <Typography variant="h6" fontWeight={700}>Best Sellers</Typography>
                  <Typography variant="caption" color="primary.main" sx={{ cursor: 'pointer', fontWeight: 600 }}>View All</Typography>
                </Box>
                <List disablePadding>
                  {MOCK_PRODUCTS.slice(0, 5).map((p, i) => (
                    <Box key={p.id}>
                      <ListItem disablePadding sx={{ py: 1.5 }}>
                        <ListItemAvatar>
                          <Avatar src={p.image} sx={{ borderRadius: 2, width: 44, height: 44 }} />
                        </ListItemAvatar>
                        <ListItemText
                          primary={<Typography variant="body2" fontWeight={700}>{p.name}</Typography>}
                          secondary={
                            <Box sx={{ mt: 0.5 }}>
                              <LinearProgress
                                variant="determinate"
                                value={90 - i * 15}
                                sx={{
                                  height: 4, borderRadius: 2,
                                  bgcolor: alpha('#C68B59', 0.15),
                                  '& .MuiLinearProgress-bar': { bgcolor: '#C68B59', borderRadius: 2 },
                                }}
                              />
                            </Box>
                          }
                        />
                        <Box sx={{ textAlign: 'right', ml: 2 }}>
                          <Typography variant="body2" fontWeight={700} color="primary.main">₱{p.price}</Typography>
                          <Typography variant="caption" color="text.secondary">{220 - i * 35} sold</Typography>
                        </Box>
                      </ListItem>
                      {i < 4 && <Divider />}
                    </Box>
                  ))}
                </List>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

        {/* Low Stock Alert */}
        <Grid item xs={12}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>
            <Card sx={{ border: `1px solid ${alpha('#E63946', 0.3)}` }}>
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                  <Warning sx={{ color: 'warning.main' }} />
                  <Typography variant="h6" fontWeight={700}>Low Stock Alerts</Typography>
                  <Chip label="3 items" size="small" sx={{ bgcolor: alpha('#E63946', 0.12), color: 'error.main', fontWeight: 700 }} />
                </Box>
                <Grid container spacing={2}>
                  {[
                    { name: 'Oat Milk', current: 3.5, min: 5, unit: 'L' },
                    { name: 'Caramel Syrup', current: 2.2, min: 3, unit: 'L' },
                    { name: 'Matcha Powder', current: 1.2, min: 1, unit: 'kg' },
                  ].map((item) => (
                    <Grid item xs={12} sm={4} key={item.name}>
                      <Box sx={{ p: 2, bgcolor: alpha('#E63946', 0.05), borderRadius: 2, border: `1px solid ${alpha('#E63946', 0.15)}` }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                          <Typography variant="body2" fontWeight={700}>{item.name}</Typography>
                          <Chip label="Low" size="small" sx={{ bgcolor: 'error.main', color: '#fff', height: 20, fontSize: '0.65rem' }} />
                        </Box>
                        <Typography variant="caption" color="text.secondary">
                          {item.current} {item.unit} remaining (min: {item.min} {item.unit})
                        </Typography>
                        <LinearProgress
                          variant="determinate"
                          value={(item.current / item.min) * 100}
                          sx={{
                            mt: 1, height: 5, borderRadius: 2,
                            bgcolor: alpha('#E63946', 0.15),
                            '& .MuiLinearProgress-bar': { bgcolor: 'error.main', borderRadius: 2 },
                          }}
                        />
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>
      </Grid>
    </Box>
  );
};
