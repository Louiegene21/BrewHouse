import React from 'react';
import { Paper, BottomNavigation, BottomNavigationAction, Badge } from '@mui/material';
import { Dashboard, PointOfSale, Receipt, Inventory2, Assessment } from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';

const navItems = [
  { label: 'Home', icon: <Dashboard />, path: '/pos/dashboard' },
  { label: 'Cashier', icon: <PointOfSale />, path: '/pos/cashier' },
  { label: 'Orders', icon: <Badge badgeContent={8} color="error"><Receipt /></Badge>, path: '/pos/orders' },
  { label: 'Inventory', icon: <Inventory2 />, path: '/pos/inventory' },
  { label: 'Reports', icon: <Assessment />, path: '/pos/reports' },
];

export const BottomNav: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const current = navItems.findIndex((i) => i.path === location.pathname);

  return (
    <Paper
      elevation={8}
      sx={{
        position: 'fixed', bottom: 0, left: 0, right: 0,
        display: { xs: 'block', lg: 'none' },
        zIndex: 1200, borderRadius: '16px 16px 0 0',
        overflow: 'hidden',
      }}
    >
      <BottomNavigation value={current} onChange={(_, val) => navigate(navItems[val].path)} showLabels>
        {navItems.map((item) => (
          <BottomNavigationAction key={item.path} label={item.label} icon={item.icon}
            sx={{ '&.Mui-selected': { color: 'primary.main' } }}
          />
        ))}
      </BottomNavigation>
    </Paper>
  );
};
