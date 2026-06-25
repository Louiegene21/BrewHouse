import React, { useState } from 'react';
import {
  AppBar, Toolbar, IconButton, Typography, Box, Badge, Avatar,
  Menu, MenuItem, Divider, Chip, InputBase, useTheme, alpha
} from '@mui/material';
import {
  Menu as MenuIcon, Notifications, DarkMode, LightMode,
  Search, Person, KeyboardArrowDown, Coffee
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useUIStore } from '../../../store';

interface NavbarProps {
  title?: string;
  showSearch?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ title = 'Dashboard', showSearch = true }) => {
  const theme = useTheme();
  const { isDarkMode, toggleDarkMode, setSidebarOpen, sidebarOpen } = useUIStore();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  return (
    <AppBar position="sticky" elevation={0}>
      <Toolbar sx={{ gap: 1.5, minHeight: '72px !important' }}>
        <IconButton onClick={() => setSidebarOpen(!sidebarOpen)} sx={{ display: { xs: 'flex', lg: 'none' } }}>
          <MenuIcon />
        </IconButton>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography variant="h6" fontWeight={700} noWrap>
            {title}
          </Typography>
          <Chip
            label="LIVE"
            size="small"
            sx={{
              bgcolor: 'success.main', color: '#fff', fontWeight: 700,
              fontSize: '0.6rem', height: 18,
              animation: 'pulse 2s infinite',
              '@keyframes pulse': {
                '0%, 100%': { opacity: 1 },
                '50%': { opacity: 0.7 },
              },
            }}
          />
        </Box>

        {showSearch && (
          <Box
            sx={{
              flex: 1, maxWidth: 400, mx: 'auto',
              bgcolor: alpha(theme.palette.text.primary, 0.06),
              borderRadius: 3, display: 'flex', alignItems: 'center',
              px: 2, gap: 1, transition: 'all 0.2s',
              '&:focus-within': { bgcolor: alpha(theme.palette.primary.main, 0.1), boxShadow: `0 0 0 2px ${alpha(theme.palette.primary.main, 0.3)}` },
            }}
          >
            <Search sx={{ fontSize: 18, color: 'text.secondary' }} />
            <InputBase placeholder="Search products, orders..." sx={{ flex: 1, fontSize: '0.875rem' }} />
          </Box>
        )}

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, ml: 'auto' }}>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <IconButton onClick={toggleDarkMode}>
              {isDarkMode ? <LightMode /> : <DarkMode />}
            </IconButton>
          </motion.div>

          <IconButton>
            <Badge badgeContent={3} color="error">
              <Notifications />
            </Badge>
          </IconButton>

          <Box
            onClick={(e) => setAnchorEl(e.currentTarget)}
            sx={{
              display: 'flex', alignItems: 'center', gap: 1, cursor: 'pointer',
              bgcolor: alpha(theme.palette.primary.main, 0.1),
              borderRadius: 3, px: 1.5, py: 0.8, ml: 1,
              '&:hover': { bgcolor: alpha(theme.palette.primary.main, 0.15) },
              transition: 'all 0.2s',
            }}
          >
            <Avatar sx={{ width: 30, height: 30, bgcolor: 'primary.main', fontSize: '0.8rem' }}>M</Avatar>
            <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
              <Typography variant="body2" fontWeight={600} lineHeight={1.2}>Maria Santos</Typography>
              <Typography variant="caption" color="text.secondary">Manager</Typography>
            </Box>
            <KeyboardArrowDown fontSize="small" sx={{ color: 'text.secondary' }} />
          </Box>
        </Box>
      </Toolbar>

      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
        PaperProps={{ sx: { mt: 1, minWidth: 180, borderRadius: 3 } }}
      >
        <MenuItem><Person fontSize="small" sx={{ mr: 1 }} /> Profile</MenuItem>
        <MenuItem><Coffee fontSize="small" sx={{ mr: 1 }} /> Switch Branch</MenuItem>
        <Divider />
        <MenuItem sx={{ color: 'error.main' }}>Logout</MenuItem>
      </Menu>
    </AppBar>
  );
};
