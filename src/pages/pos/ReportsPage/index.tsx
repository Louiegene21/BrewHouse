import React, { useState } from 'react';
import {
  Box, Grid, Card, CardContent, Typography, Button, Tabs, Tab,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Chip, Stack, useTheme, alpha
} from '@mui/material';
import {
  Download, TableChart, Assessment, TrendingUp, CalendarMonth
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, LineChart, Line, Legend
} from 'recharts';
import { MOCK_SALES_DATA, MONTHLY_DATA } from '../../../constants/mockData';

const dailyData = [
  { hour: '6 AM', revenue: 1200, orders: 8 },
  { hour: '7 AM', revenue: 2800, orders: 19 },
  { hour: '8 AM', revenue: 4500, orders: 31 },
  { hour: '9 AM', revenue: 3800, orders: 27 },
  { hour: '10 AM', revenue: 2200, orders: 15 },
  { hour: '11 AM', revenue: 1800, orders: 13 },
  { hour: '12 PM', revenue: 3600, orders: 25 },
  { hour: '1 PM', revenue: 2900, orders: 20 },
  { hour: '2 PM', revenue: 1500, orders: 10 },
  { hour: '3 PM', revenue: 2100, orders: 15 },
  { hour: '4 PM', revenue: 1900, orders: 13 },
  { hour: '5 PM', revenue: 1200, orders: 8 },
];

const topProducts = [
  { rank: 1, name: 'Caramel Cloud Latte', category: 'Latte', sold: 234, revenue: 33930, growth: '+18%' },
  { rank: 2, name: 'Nitro Cold Brew', category: 'Cold Brew', sold: 198, revenue: 32670, growth: '+24%' },
  { rank: 3, name: 'Signature Espresso', category: 'Espresso', sold: 187, revenue: 15895, growth: '+8%' },
  { rank: 4, name: 'Iced Brown Sugar Esp.', category: 'Cold Brew', sold: 165, revenue: 24750, growth: '+31%' },
  { rank: 5, name: 'Honey Oat Cappuccino', category: 'Espresso', sold: 142, revenue: 19170, growth: '+12%' },
];

export const ReportsPage: React.FC = () => {
  const theme = useTheme();
  const [activeTab, setActiveTab] = useState('daily');
  const isDark = theme.palette.mode === 'dark';

  const tooltipStyle = {
    contentStyle: {
      borderRadius: 12, border: 'none',
      boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
      background: isDark ? '#1C1209' : '#fff',
    },
  };

  return (
    <Box sx={{ p: { xs: 2, md: 3 } }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h5" fontWeight={800}>Sales Reports</Typography>
          <Typography variant="body2" color="text.secondary">Analytics and business insights</Typography>
        </Box>
        <Stack direction="row" spacing={1.5}>
          <Button variant="outlined" startIcon={<Download />} sx={{ borderRadius: 2 }}>Export CSV</Button>
          <Button variant="outlined" startIcon={<TableChart />} sx={{ borderRadius: 2 }}>Export Excel</Button>
          <Button variant="contained" startIcon={<CalendarMonth />}
            sx={{ background: 'linear-gradient(135deg, #C68B59 0%, #6B3A2A 100%)', borderRadius: 2 }}>
            Date Range
          </Button>
        </Stack>
      </Box>

      {/* KPI Cards */}
      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        {[
          { label: "Today's Revenue", value: '₱24,500', change: '+12.5%', color: '#C68B59' },
          { label: 'Avg Order Value', value: '₱141.60', change: '+3.2%', color: '#2A9D8F' },
          { label: 'Total Transactions', value: '173', change: '+9.8%', color: '#457B9D' },
          { label: 'Gross Profit', value: '₱14,700', change: '+15.1%', color: '#D4AF37' },
        ].map((kpi, i) => (
          <Grid item xs={6} lg={3} key={kpi.label}>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
              <Card sx={{ p: 3, borderLeft: `4px solid ${kpi.color}` }}>
                <Typography variant="h4" fontWeight={800} sx={{ color: kpi.color }}>{kpi.value}</Typography>
                <Typography variant="body2" color="text.secondary" gutterBottom>{kpi.label}</Typography>
                <Chip label={kpi.change} size="small" sx={{ bgcolor: alpha('#2A9D8F', 0.12), color: '#2A9D8F', fontWeight: 700, fontSize: '0.7rem' }} />
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>

      {/* Chart Tabs */}
      <Card sx={{ mb: 3 }}>
        <CardContent sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3, flexWrap: 'wrap', gap: 2 }}>
            <Typography variant="h6" fontWeight={700}>Revenue Overview</Typography>
            <Tabs value={activeTab} onChange={(_, v) => setActiveTab(v)} sx={{ '& .MuiTabs-indicator': { height: 3, borderRadius: 2 } }}>
              <Tab label="Daily" value="daily" sx={{ fontSize: '0.8rem', fontWeight: 600 }} />
              <Tab label="Weekly" value="weekly" sx={{ fontSize: '0.8rem', fontWeight: 600 }} />
              <Tab label="Monthly" value="monthly" sx={{ fontSize: '0.8rem', fontWeight: 600 }} />
            </Tabs>
          </Box>

          {activeTab === 'daily' && (
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={dailyData}>
                <CartesianGrid strokeDasharray="3 3" stroke={isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'} />
                <XAxis dataKey="hour" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `₱${(v / 1000).toFixed(1)}k`} />
                <Tooltip {...tooltipStyle} formatter={(v: unknown) => [`₱${Number(v).toLocaleString()}`, 'Revenue']} />
                <Area type="monotone" dataKey="revenue" stroke="#C68B59" strokeWidth={3} fill="rgba(198,139,89,0.2)" />
              </AreaChart>
            </ResponsiveContainer>
          )}
          {activeTab === 'weekly' && (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={MOCK_SALES_DATA} barSize={32}>
                <CartesianGrid strokeDasharray="3 3" stroke={isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'} />
                <XAxis dataKey="date" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `₱${(v / 1000).toFixed(0)}k`} />
                <Tooltip {...tooltipStyle} formatter={(v: unknown) => [`₱${Number(v).toLocaleString()}`, 'Revenue']} />
                <Bar dataKey="revenue" fill="#C68B59" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
          {activeTab === 'monthly' && (
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={MONTHLY_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke={isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'} />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `₱${(v / 1000).toFixed(0)}k`} />
                <Tooltip {...tooltipStyle} formatter={(v: unknown) => [`₱${Number(v).toLocaleString()}`, 'Revenue']} />
                <Legend />
                <Line type="monotone" dataKey="revenue" stroke="#C68B59" strokeWidth={3} dot={{ fill: '#C68B59', r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>

      {/* Top Products Table */}
      <Card>
        <CardContent sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
            <Typography variant="h6" fontWeight={700}>Top Performing Products</Typography>
            <Button size="small" startIcon={<Assessment />} variant="outlined" sx={{ borderRadius: 2 }}>Full Report</Button>
          </Box>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ '& th': { fontWeight: 700, bgcolor: alpha(theme.palette.primary.main, 0.05) } }}>
                  <TableCell>Rank</TableCell>
                  <TableCell>Product</TableCell>
                  <TableCell>Category</TableCell>
                  <TableCell align="right">Units Sold</TableCell>
                  <TableCell align="right">Revenue</TableCell>
                  <TableCell align="center">Growth</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {topProducts.map((prod) => (
                  <TableRow key={prod.rank} sx={{ '&:last-child td': { border: 0 }, '&:hover': { bgcolor: alpha(theme.palette.primary.main, 0.03) } }}>
                    <TableCell>
                      <Box sx={{
                        width: 28, height: 28, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                        bgcolor: prod.rank === 1 ? alpha('#D4AF37', 0.2) : prod.rank === 2 ? alpha('#A8A9AD', 0.2) : alpha('#CD7F32', 0.2),
                        color: prod.rank === 1 ? '#D4AF37' : prod.rank === 2 ? '#A8A9AD' : '#CD7F32',
                        fontWeight: 800, fontSize: '0.8rem',
                      }}>
                        {prod.rank}
                      </Box>
                    </TableCell>
                    <TableCell><Typography variant="body2" fontWeight={700}>{prod.name}</Typography></TableCell>
                    <TableCell><Chip label={prod.category} size="small" variant="outlined" sx={{ fontSize: '0.7rem' }} /></TableCell>
                    <TableCell align="right"><Typography variant="body2" fontWeight={600}>{prod.sold}</Typography></TableCell>
                    <TableCell align="right"><Typography variant="body2" fontWeight={700} color="primary.main">₱{prod.revenue.toLocaleString()}</Typography></TableCell>
                    <TableCell align="center">
                      <Chip label={prod.growth} size="small" sx={{ bgcolor: alpha('#2A9D8F', 0.12), color: '#2A9D8F', fontWeight: 700, fontSize: '0.7rem' }} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>
    </Box>
  );
};
