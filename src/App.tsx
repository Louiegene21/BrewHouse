import React, { Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, CssBaseline, CircularProgress, Box } from '@mui/material';
import { Toaster } from 'react-hot-toast';
import { lightTheme, darkTheme } from './theme';
import { useUIStore } from './store';
import { POSLayout } from './components/common/Layout';
import { LandingPage } from './pages/Landing';
import { DashboardPage } from './pages/pos/DashboardPage';
import { CashierPage } from './pages/pos/CashierPage';
import { OrdersPage } from './pages/pos/OrdersPage';
import { ProductsPage } from './pages/pos/ProductsPage';
import { InventoryPage } from './pages/pos/InventoryPage';
import { EmployeesPage } from './pages/pos/EmployeesPage';
import { CustomersPage } from './pages/pos/CustomersPage';
import { ReportsPage } from './pages/pos/ReportsPage';

const Loader = () => (
  <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
    <CircularProgress color="primary" />
  </Box>
);

function App() {
  const { isDarkMode } = useUIStore();

  return (
    <ThemeProvider theme={isDarkMode ? darkTheme : lightTheme}>
      <CssBaseline />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            borderRadius: 12,
            fontWeight: 600,
            fontSize: '0.875rem',
          },
        }}
      />
      <BrowserRouter>
        <Suspense fallback={<Loader />}>
          <Routes>
            {/* Public Landing */}
            <Route path="/" element={<LandingPage />} />

            {/* POS Admin */}
            <Route path="/pos" element={<POSLayout />}>
              <Route index element={<Navigate to="/pos/dashboard" replace />} />
              <Route path="dashboard" element={<DashboardPage />} />
              <Route path="cashier" element={<CashierPage />} />
              <Route path="orders" element={<OrdersPage />} />
              <Route path="products" element={<ProductsPage />} />
              <Route path="inventory" element={<InventoryPage />} />
              <Route path="employees" element={<EmployeesPage />} />
              <Route path="customers" element={<CustomersPage />} />
              <Route path="reports" element={<ReportsPage />} />
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
