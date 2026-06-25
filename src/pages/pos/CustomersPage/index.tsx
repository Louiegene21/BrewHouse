import React, { useState } from 'react';
import {
  Box, Grid, Card, CardContent, Typography, Avatar, Chip, Button,
  TextField, InputAdornment, Stack, LinearProgress, useTheme, alpha
} from '@mui/material';
import { Search, Star, WorkspacePremium, CardMembership } from '@mui/icons-material';
import { motion } from 'framer-motion';
import { MOCK_CUSTOMERS } from '../../../constants/mockData';
import { MembershipTier } from '../../../types';

const TIER_CONFIG: Record<MembershipTier, { label: string; color: string; icon: React.ReactNode; minPoints: number }> = {
  bronze: { label: 'Bronze', color: '#CD7F32', icon: <Star />, minPoints: 0 },
  silver: { label: 'Silver', color: '#A8A9AD', icon: <Star />, minPoints: 500 },
  gold: { label: 'Gold', color: '#D4AF37', icon: <WorkspacePremium />, minPoints: 2000 },
  platinum: { label: 'Platinum', color: '#E5E4E2', icon: <CardMembership />, minPoints: 5000 },
};

const TIER_ORDER: MembershipTier[] = ['bronze', 'silver', 'gold', 'platinum'];

export const CustomersPage: React.FC = () => {
  const theme = useTheme();
  const [search, setSearch] = useState('');

  const filtered = MOCK_CUSTOMERS.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()) || c.email.includes(search.toLowerCase())
  );

  return (
    <Box sx={{ p: { xs: 2, md: 3 } }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h5" fontWeight={800}>Customer Management</Typography>
          <Typography variant="body2" color="text.secondary">{MOCK_CUSTOMERS.length} registered customers</Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 1.5 }}>
          <TextField
            placeholder="Search customers..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            size="small"
            InputProps={{ startAdornment: <InputAdornment position="start"><Search fontSize="small" /></InputAdornment>, sx: { borderRadius: 2 } }}
          />
        </Box>
      </Box>

      {/* Tier Summary */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        {TIER_ORDER.map((tier) => {
          const config = TIER_CONFIG[tier];
          const count = MOCK_CUSTOMERS.filter((c) => c.membershipTier === tier).length;
          return (
            <Grid item xs={6} sm={3} key={tier}>
              <Card sx={{ p: 2, border: `1px solid ${alpha(config.color, 0.4)}` }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <Box sx={{ color: config.color }}>{config.icon}</Box>
                  <Box>
                    <Typography variant="h5" fontWeight={800}>{count}</Typography>
                    <Typography variant="caption" sx={{ color: config.color, fontWeight: 700 }}>{config.label}</Typography>
                  </Box>
                </Box>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      {/* Customer Cards */}
      <Grid container spacing={2.5}>
        {filtered.map((customer, i) => {
          const tier = TIER_CONFIG[customer.membershipTier];
          const currentTierIndex = TIER_ORDER.indexOf(customer.membershipTier);
          const nextTier = TIER_ORDER[currentTierIndex + 1];
          const nextTierConfig = nextTier ? TIER_CONFIG[nextTier] : null;
          const pointsToNext = nextTierConfig ? nextTierConfig.minPoints - customer.loyaltyPoints : 0;
          const progressToNext = nextTierConfig
            ? ((customer.loyaltyPoints - tier.minPoints) / (nextTierConfig.minPoints - tier.minPoints)) * 100
            : 100;

          return (
            <Grid item xs={12} sm={6} lg={4} xl={3} key={customer.id}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
              >
                <Card sx={{ height: '100%', border: `1px solid ${alpha(tier.color, 0.25)}` }}>
                  <Box sx={{ height: 6, background: `linear-gradient(90deg, ${tier.color}, ${alpha(tier.color, 0.3)})` }} />
                  <CardContent sx={{ p: 3 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Avatar sx={{ bgcolor: alpha(tier.color, 0.2), color: tier.color, width: 48, height: 48, fontWeight: 800 }}>
                          {customer.name.split(' ').map((n) => n[0]).join('')}
                        </Avatar>
                        <Box>
                          <Typography variant="subtitle1" fontWeight={700}>{customer.name}</Typography>
                          <Typography variant="caption" color="text.secondary">{customer.email}</Typography>
                        </Box>
                      </Box>
                      <Chip
                        icon={<span style={{ color: tier.color, fontSize: '14px' }}>★</span>}
                        label={tier.label}
                        size="small"
                        sx={{ bgcolor: alpha(tier.color, 0.12), color: tier.color, fontWeight: 700, fontSize: '0.7rem' }}
                      />
                    </Box>

                    {/* Stats */}
                    <Grid container spacing={1.5} sx={{ mb: 2 }}>
                      {[
                        { label: 'Total Spent', value: `₱${customer.totalSpent.toLocaleString()}` },
                        { label: 'Visits', value: customer.visitCount },
                        { label: 'Avg Spend', value: `₱${Math.round(customer.totalSpent / customer.visitCount)}` },
                        { label: 'Since', value: customer.joinDate.getFullYear() },
                      ].map((stat) => (
                        <Grid item xs={6} key={stat.label}>
                          <Box sx={{ p: 1.5, bgcolor: alpha(theme.palette.primary.main, 0.05), borderRadius: 2, textAlign: 'center' }}>
                            <Typography variant="body2" fontWeight={800}>{stat.value}</Typography>
                            <Typography variant="caption" color="text.secondary">{stat.label}</Typography>
                          </Box>
                        </Grid>
                      ))}
                    </Grid>

                    {/* Loyalty Points */}
                    <Box sx={{ p: 2, bgcolor: alpha(tier.color, 0.06), borderRadius: 2, mb: 2 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography variant="body2" fontWeight={700}>Loyalty Points</Typography>
                        <Typography variant="h6" fontWeight={800} sx={{ color: tier.color }}>{customer.loyaltyPoints.toLocaleString()}</Typography>
                      </Box>
                      {nextTierConfig && (
                        <>
                          <LinearProgress
                            variant="determinate"
                            value={progressToNext}
                            sx={{
                              height: 6, borderRadius: 3, mb: 0.5,
                              bgcolor: alpha(tier.color, 0.2),
                              '& .MuiLinearProgress-bar': { bgcolor: tier.color, borderRadius: 3 },
                            }}
                          />
                          <Typography variant="caption" color="text.secondary">
                            {pointsToNext} pts to {nextTierConfig.label}
                          </Typography>
                        </>
                      )}
                      {!nextTierConfig && (
                        <Typography variant="caption" sx={{ color: tier.color, fontWeight: 700 }}>
                          🎉 Highest Tier Member!
                        </Typography>
                      )}
                    </Box>

                    <Button fullWidth variant="outlined" size="small" sx={{ borderRadius: 2 }}>
                      View Purchase History
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
};
