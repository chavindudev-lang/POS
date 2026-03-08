
import { create } from 'zustand';
import authService from '../services/authService';

export const useAuthStore = create((set) => ({
  user: authService.getStoredUser(),
  token: localStorage.getItem('token'),
  isAuthenticated: authService.isAuthenticated(),
  loading: false,
  error: null,

  // Login
  login: async (credentials) => {
    set({ loading: true, error: null });
    try {
      const data = await authService.login(credentials);
      set({
        user: data.user,
        token: data.token,
        isAuthenticated: true,
        loading: false,
        error: null
      });
      return data;
    } catch (error) {
      set({
        error: error.response?.data?.error?.message || 'Login failed',
        loading: false
      });
      throw error;
    }
  },

  // Logout
  logout: async () => {
    await authService.logout();
    set({
      user: null,
      token: null,
      isAuthenticated: false,
      error: null
    });
  },

  // Update user
  updateUser: (userData) => {
    set({ user: userData });
    localStorage.setItem('user', JSON.stringify(userData));
  },

  // Clear error
  clearError: () => set({ error: null }),
}));

