import React, { useState } from 'react';
import {
  Box, Grid, Card, CardContent, Typography, Avatar, Chip, IconButton,
  Button, TextField, InputAdornment, Stack, Dialog, DialogTitle,
  DialogContent, DialogActions, Badge, Tooltip, useTheme, alpha
} from '@mui/material';
import { Search, Add, Edit, VerifiedUser, Block, Email, Phone, Close, AdminPanelSettings } from '@mui/icons-material';
import { motion } from 'framer-motion';
import { MOCK_EMPLOYEES } from '../../../constants/mockData';
import { EmployeeRole } from '../../../types';

const ROLE_CONFIG: Record<EmployeeRole, { label: string; color: string }> = {
  admin: { label: 'Admin', color: '#E63946' },
  manager: { label: 'Manager', color: '#C68B59' },
  cashier: { label: 'Cashier', color: '#457B9D' },
  barista: { label: 'Barista', color: '#2A9D8F' },
};

const AVATAR_COLORS = ['#C68B59', '#2A9D8F', '#457B9D', '#E63946', '#9B5DE5'];

export const EmployeesPage: React.FC = () => {
  const theme = useTheme();
  const [search, setSearch] = useState('');
  const [addOpen, setAddOpen] = useState(false);

  const filtered = MOCK_EMPLOYEES.filter((e) =>
    e.name.toLowerCase().includes(search.toLowerCase()) || e.role.includes(search.toLowerCase())
  );

  return (
    <Box sx={{ p: { xs: 2, md: 3 } }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h5" fontWeight={800}>Team Management</Typography>
          <Typography variant="body2" color="text.secondary">{MOCK_EMPLOYEES.filter((e) => e.isActive).length} active staff members</Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 1.5 }}>
          <TextField
            placeholder="Search staff..."
            value={search}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearch(e.target.value)}
            size="small"
            InputProps={{ startAdornment: <InputAdornment position="start"><Search fontSize="small" /></InputAdornment>, sx: { borderRadius: 2 } }}
          />
          <Button variant="contained" startIcon={<Add />} onClick={() => setAddOpen(true)}
            sx={{ background: 'linear-gradient(135deg, #C68B59 0%, #6B3A2A 100%)', borderRadius: 2 }}>
            Add Staff
          </Button>
        </Box>
      </Box>

      {/* Role Summary */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        {Object.entries(ROLE_CONFIG).map(([role, config]) => {
          const count = MOCK_EMPLOYEES.filter((e) => e.role === role).length;
          return (
            <Grid item xs={6} sm={3} key={role}>
              <Card sx={{ p: 2, border: `1px solid ${alpha(config.color, 0.3)}` }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <Box sx={{ p: 1, bgcolor: alpha(config.color, 0.12), borderRadius: 1.5, color: config.color }}>
                    <AdminPanelSettings fontSize="small" />
                  </Box>
                  <Box>
                    <Typography variant="h5" fontWeight={800}>{count}</Typography>
                    <Typography variant="caption" color="text.secondary">{config.label}s</Typography>
                  </Box>
                </Box>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      {/* Employee Cards */}
      <Grid container spacing={2.5}>
        {filtered.map((emp, i) => {
          const roleConfig = ROLE_CONFIG[emp.role];
          return (
            <Grid item xs={12} sm={6} lg={4} xl={3} key={emp.id}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
              >
                <Card sx={{ height: '100%', opacity: emp.isActive ? 1 : 0.65 }}>
                  <CardContent sx={{ p: 3 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2.5 }}>
                      <Badge
                        overlap="circular"
                        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                        badgeContent={
                          <Box sx={{
                            width: 14, height: 14, borderRadius: '50%',
                            bgcolor: emp.isActive ? '#2A9D8F' : '#E63946',
                            border: `2px solid ${theme.palette.background.paper}`,
                          }} />
                        }
                      >
                        <Avatar
                          sx={{
                            width: 56, height: 56, fontSize: '1.2rem', fontWeight: 800,
                            bgcolor: AVATAR_COLORS[i % AVATAR_COLORS.length],
                          }}
                        >
                          {emp.name.split(' ').map((n) => n[0]).join('')}
                        </Avatar>
                      </Badge>
                      <Box sx={{ display: 'flex', gap: 0.5 }}>
                        <Tooltip title="Edit"><IconButton size="small"><Edit fontSize="small" /></IconButton></Tooltip>
                        <Tooltip title={emp.isActive ? 'Deactivate' : 'Activate'}>
                          <IconButton size="small" color={emp.isActive ? 'error' : 'success'}>
                            {emp.isActive ? <Block fontSize="small" /> : <VerifiedUser fontSize="small" />}
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </Box>

                    <Typography variant="h6" fontWeight={700} gutterBottom>{emp.name}</Typography>
                    <Chip
                      label={roleConfig.label}
                      size="small"
                      sx={{ bgcolor: alpha(roleConfig.color, 0.12), color: roleConfig.color, fontWeight: 700, fontSize: '0.7rem', mb: 2 }}
                    />

                    <Stack spacing={1}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Email sx={{ fontSize: 14, color: 'text.secondary' }} />
                        <Typography variant="caption" color="text.secondary" noWrap>{emp.email}</Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Phone sx={{ fontSize: 14, color: 'text.secondary' }} />
                        <Typography variant="caption" color="text.secondary">{emp.phone}</Typography>
                      </Box>
                    </Stack>

                    <Box sx={{ mt: 2, pt: 2, borderTop: `1px solid ${theme.palette.divider}`, display: 'flex', justifyContent: 'space-between' }}>
                      <Box>
                        <Typography variant="caption" color="text.secondary">Hired</Typography>
                        <Typography variant="body2" fontWeight={600}>{emp.hireDate.toLocaleDateString()}</Typography>
                      </Box>
                      <Chip
                        label={emp.isActive ? 'Active' : 'Inactive'}
                        size="small"
                        sx={{
                          bgcolor: emp.isActive ? alpha('#2A9D8F', 0.12) : alpha('#E63946', 0.12),
                          color: emp.isActive ? '#2A9D8F' : '#E63946',
                          fontWeight: 700,
                        }}
                      />
                    </Box>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          );
        })}
      </Grid>

      {/* Add Dialog */}
      <Dialog open={addOpen} onClose={() => setAddOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Typography variant="h6" fontWeight={700}>Add New Staff Member</Typography>
          <IconButton onClick={() => setAddOpen(false)}><Close /></IconButton>
        </DialogTitle>
        <DialogContent dividers>
          <Grid container spacing={2} sx={{ pt: 1 }}>
            <Grid item xs={12} sm={6}><TextField fullWidth label="Full Name" /></Grid>
            <Grid item xs={12} sm={6}><TextField fullWidth label="Email" type="email" /></Grid>
            <Grid item xs={12} sm={6}><TextField fullWidth label="Phone" /></Grid>
            <Grid item xs={12} sm={6}><TextField fullWidth label="Role" select SelectProps={{ native: true }}>
              {Object.entries(ROLE_CONFIG).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
            </TextField></Grid>
            <Grid item xs={12}><TextField fullWidth label="PIN (4 digits)" type="password" inputProps={{ maxLength: 4 }} /></Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ p: 2.5, gap: 1.5 }}>
          <Button variant="outlined" onClick={() => setAddOpen(false)} sx={{ flex: 1 }}>Cancel</Button>
          <Button variant="contained" onClick={() => setAddOpen(false)} sx={{ flex: 2, background: 'linear-gradient(135deg, #C68B59 0%, #6B3A2A 100%)' }}>
            Add Staff Member
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};
