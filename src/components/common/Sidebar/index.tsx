import React from 'react';
import {
  Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText,
  Box, Typography, Divider, Chip, Avatar, Tooltip, useTheme
} from '@mui/material';
import {
  Dashboard, PointOfSale, Receipt, Inventory2, RestaurantMenu,
  People, PersonSearch, Assessment, Settings, Coffee, ChevronLeft, ChevronRight,
  Logout, NotificationsActive
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useUIStore } from '../../../store';

const DRAWER_WIDTH = 260;
const COLLAPSED_WIDTH = 72;

const navItems = [
  { label: 'Dashboard', icon: <Dashboard />, path: '/pos/dashboard', badge: null },
  { label: 'Cashier', icon: <PointOfSale />, path: '/pos/cashier', badge: 'LIVE' },
  { label: 'Orders', icon: <Receipt />, path: '/pos/orders', badge: '8' },
  { label: 'Products', icon: <RestaurantMenu />, path: '/pos/products', badge: null },
  { label: 'Inventory', icon: <Inventory2 />, path: '/pos/inventory', badge: '3' },
  { label: 'Employees', icon: <People />, path: '/pos/employees', badge: null },
  { label: 'Customers', icon: <PersonSearch />, path: '/pos/customers', badge: null },
  { label: 'Reports', icon: <Assessment />, path: '/pos/reports', badge: null },
];

export const Sidebar: React.FC = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const { sidebarOpen, setSidebarOpen } = useUIStore();

  const isActive = (path: string) => location.pathname === path;

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: sidebarOpen ? DRAWER_WIDTH : COLLAPSED_WIDTH,
        flexShrink: 0,
        transition: 'width 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        '& .MuiDrawer-paper': {
          width: sidebarOpen ? DRAWER_WIDTH : COLLAPSED_WIDTH,
          overflowX: 'hidden',
          transition: 'width 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          borderRight: `1px solid ${theme.palette.divider}`,
          background: theme.palette.mode === 'dark'
            ? 'linear-gradient(180deg, #150E07 0%, #1C1209 100%)'
            : 'linear-gradient(180deg, #FFFFFF 0%, #FFF8F2 100%)',
        },
      }}
    >
      {/* Logo */}
      <Box
        sx={{
          p: 2,
          display: 'flex',
          alignItems: 'center',
          gap: 1.5,
          minHeight: 72,
          borderBottom: `1px solid ${theme.palette.divider}`,
        }}
      >
        <motion.div whileHover={{ rotate: 15 }} transition={{ duration: 0.3 }}>
          <Avatar sx={{ bgcolor: 'primary.main', width: 40, height: 40 }}>
            <Coffee sx={{ fontSize: 22 }} />
          </Avatar>
        </motion.div>
        <AnimatePresence>
          {sidebarOpen && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
            >
              <Typography variant="h6" fontWeight={800} color="primary.main" noWrap>
                BrewPOS
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Coffee Management
              </Typography>
            </motion.div>
          )}
        </AnimatePresence>
      </Box>

      {/* Nav Items */}
      <List sx={{ flex: 1, pt: 1, px: 1 }}>
        {navItems.map((item) => {
          const active = isActive(item.path);
          return (
            <Tooltip key={item.path} title={!sidebarOpen ? item.label : ''} placement="right">
              <ListItem disablePadding sx={{ mb: 0.5 }}>
                <ListItemButton
                  onClick={() => navigate(item.path)}
                  sx={{
                    borderRadius: 2,
                    px: 1.5,
                    py: 1.2,
                    bgcolor: active ? 'primary.main' : 'transparent',
                    color: active ? 'primary.contrastText' : 'text.secondary',
                    '&:hover': {
                      bgcolor: active ? 'primary.dark' : 'action.hover',
                      color: active ? 'primary.contrastText' : 'text.primary',
                    },
                    transition: 'all 0.2s ease',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  {active && (
                    <motion.div
                      layoutId="activeTab"
                      style={{
                        position: 'absolute', inset: 0,
                        background: 'rgba(255,255,255,0.1)',
                        borderRadius: 8,
                      }}
                    />
                  )}
                  <ListItemIcon
                    sx={{
                      minWidth: 36,
                      color: active ? 'primary.contrastText' : 'inherit',
                    }}
                  >
                    {item.icon}
                  </ListItemIcon>
                  <AnimatePresence>
                    {sidebarOpen && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
                      >
                        <ListItemText
                          primary={item.label}
                          primaryTypographyProps={{ fontSize: '0.875rem', fontWeight: active ? 700 : 500 }}
                        />
                        {item.badge && (
                          <Chip
                            label={item.badge}
                            size="small"
                            sx={{
                              height: 20,
                              fontSize: '0.65rem',
                              fontWeight: 700,
                              bgcolor: active ? 'rgba(255,255,255,0.25)' : 'error.main',
                              color: '#fff',
                            }}
                          />
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </ListItemButton>
              </ListItem>
            </Tooltip>
          );
        })}
      </List>

      <Divider />

      {/* Footer */}
      <Box sx={{ p: 1 }}>
        <Tooltip title={!sidebarOpen ? 'Notifications' : ''} placement="right">
          <ListItemButton sx={{ borderRadius: 2, px: 1.5, py: 1 }}>
            <ListItemIcon sx={{ minWidth: 36 }}>
              <NotificationsActive fontSize="small" />
            </ListItemIcon>
            {sidebarOpen && <ListItemText primary="Alerts" primaryTypographyProps={{ fontSize: '0.875rem' }} />}
          </ListItemButton>
        </Tooltip>
        <Tooltip title={!sidebarOpen ? 'Settings' : ''} placement="right">
          <ListItemButton sx={{ borderRadius: 2, px: 1.5, py: 1 }}>
            <ListItemIcon sx={{ minWidth: 36 }}>
              <Settings fontSize="small" />
            </ListItemIcon>
            {sidebarOpen && <ListItemText primary="Settings" primaryTypographyProps={{ fontSize: '0.875rem' }} />}
          </ListItemButton>
        </Tooltip>
        <Tooltip title={!sidebarOpen ? 'Logout' : ''} placement="right">
          <ListItemButton sx={{ borderRadius: 2, px: 1.5, py: 1, color: 'error.main' }}>
            <ListItemIcon sx={{ minWidth: 36, color: 'error.main' }}>
              <Logout fontSize="small" />
            </ListItemIcon>
            {sidebarOpen && <ListItemText primary="Logout" primaryTypographyProps={{ fontSize: '0.875rem' }} />}
          </ListItemButton>
        </Tooltip>

        <Divider sx={{ my: 1 }} />

        {/* Collapse toggle */}
        <ListItemButton
          onClick={() => setSidebarOpen(!sidebarOpen)}
          sx={{ borderRadius: 2, px: 1.5, py: 1, justifyContent: sidebarOpen ? 'flex-start' : 'center' }}
        >
          <ListItemIcon sx={{ minWidth: 36 }}>
            {sidebarOpen ? <ChevronLeft /> : <ChevronRight />}
          </ListItemIcon>
          {sidebarOpen && <ListItemText primary="Collapse" primaryTypographyProps={{ fontSize: '0.875rem' }} />}
        </ListItemButton>
      </Box>
    </Drawer>
  );
};
