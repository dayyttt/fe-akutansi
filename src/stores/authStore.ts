import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import api from '../lib/axios';
import { queryClient } from '../lib/queryClient';

interface User {
  id: number;
  name: string;
  email: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string, passwordConfirmation: string) => Promise<void>;
  logout: () => Promise<void>;
  setUser: (user: User) => void;
  checkAuth: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,

      login: async (email, password) => {
        const response = await api.post('/auth/login', { email, password });
        const { user, token } = response.data;
        
        localStorage.setItem('token', token);
        set({ user, token, isAuthenticated: true });
      },

      register: async (name, email, password, passwordConfirmation) => {
        const response = await api.post('/auth/register', {
          name,
          email,
          password,
          password_confirmation: passwordConfirmation,
        });
        const { user, token } = response.data;
        
        localStorage.setItem('token', token);
        set({ user, token, isAuthenticated: true });
      },

      logout: async () => {
        try {
          // Call logout API
          await api.post('/auth/logout');
        } catch (error) {
          console.error('Logout API error:', error);
          // Continue with logout even if API fails
        } finally {
          // Clear token from localStorage
          localStorage.removeItem('token');
          
          // Clear auth state
          set({ user: null, token: null, isAuthenticated: false });
          
          // Clear all React Query cache
          queryClient.clear();
          
          // Clear persisted storage
          localStorage.removeItem('auth-storage');
        }
      },

      setUser: (user) => set({ user }),

      checkAuth: () => {
        const token = localStorage.getItem('token');
        const state = get();
        
        // If no token in localStorage, clear auth state
        if (!token) {
          if (state.isAuthenticated) {
            set({ user: null, token: null, isAuthenticated: false });
            localStorage.removeItem('auth-storage');
          }
        } else {
          // If token exists but state is not authenticated, sync it
          if (!state.isAuthenticated) {
            set({ token, isAuthenticated: true });
          }
        }
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ 
        token: state.token, 
        user: state.user,
        isAuthenticated: state.isAuthenticated 
      }),
    }
  )
);
