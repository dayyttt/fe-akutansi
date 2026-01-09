import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from './lib/queryClient';
import { useAuthStore } from './stores/authStore';

import MainLayout from './components/layout/MainLayout';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Dashboard from './pages/dashboard/Dashboard';
import Accounts from './pages/accounting/Accounts';
import Journals from './pages/accounting/Journals';
import CashIn from './pages/cash-bank/CashIn';
import CashOut from './pages/cash-bank/CashOut';
import Transfer from './pages/cash-bank/Transfer';

// Protected Route Component
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, checkAuth } = useAuthStore();
  
  // Check auth on mount
  useEffect(() => {
    checkAuth();
  }, [checkAuth]);
  
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />;
}

// Public Route Component (redirect if authenticated)
function PublicRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, checkAuth } = useAuthStore();
  
  // Check auth on mount
  useEffect(() => {
    checkAuth();
  }, [checkAuth]);
  
  return !isAuthenticated ? <>{children}</> : <Navigate to="/" replace />;
}

function App() {
  const checkAuth = useAuthStore((state) => state.checkAuth);
  
  // Check auth on app mount
  useEffect(() => {
    checkAuth();
  }, [checkAuth]);
  
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
          <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />

          {/* Protected Routes */}
          <Route element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/accounts" element={<Accounts />} />
            <Route path="/journals" element={<Journals />} />
            <Route path="/cash-in" element={<CashIn />} />
            <Route path="/cash-out" element={<CashOut />} />
            <Route path="/transfer" element={<Transfer />} />
            <Route path="/contacts" element={<div className="text-2xl font-bold">Contacts (Coming Soon)</div>} />
            <Route path="/invoices" element={<div className="text-2xl font-bold">Invoices (Coming Soon)</div>} />
            <Route path="/reports" element={<div className="text-2xl font-bold">Reports (Coming Soon)</div>} />
            <Route path="/settings" element={<div className="text-2xl font-bold">Settings (Coming Soon)</div>} />
          </Route>

          {/* Catch all */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
