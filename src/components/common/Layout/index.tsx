import React from 'react';
import { Box } from '@mui/material';
import { Outlet } from 'react-router-dom';
import { Sidebar } from '../Sidebar';
import { Navbar } from '../Navbar';
import { BottomNav } from '../BottomNav';
import { useUIStore } from '../../../store';

interface LayoutProps {
  title?: string;
}

export const POSLayout: React.FC<LayoutProps> = ({ title }) => {
  const { sidebarOpen } = useUIStore();

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      <Box sx={{ display: { xs: 'none', lg: 'block' } }}>
        <Sidebar />
      </Box>
      <Box
        component="main"
        sx={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          minWidth: 0,
          pb: { xs: 8, lg: 0 },
          transition: 'margin 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
        <Navbar title={title} />
        <Box sx={{ flex: 1, overflow: 'auto' }}>
          <Outlet />
        </Box>
      </Box>
      <BottomNav />
    </Box>
  );
};
