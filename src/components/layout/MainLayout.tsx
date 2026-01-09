import { useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/stores/authStore';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

export default function MainLayout() {
  const navigate = useNavigate();
  const { isAuthenticated, checkAuth } = useAuthStore();
  
  useEffect(() => {
    // Check auth on mount
    checkAuth();
    
    // If not authenticated after check, redirect to login
    if (!isAuthenticated) {
      navigate('/login', { replace: true });
    }
  }, [isAuthenticated, checkAuth, navigate]);
  
  // Don't render layout if not authenticated
  if (!isAuthenticated) {
    return null;
  }
  
  return (
    <div className="flex h-screen overflow-hidden bg-navy-50">
      {/* Fixed Sidebar */}
      <Sidebar />
      
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Fixed Navbar */}
        <Navbar />
        
        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
