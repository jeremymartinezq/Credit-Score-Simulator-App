import { create } from 'zustand';
import { authAPI, userAPI } from '../services/api';

const useAuthStore = create((set) => ({
  user: null,
  token: localStorage.getItem('token'),
  isAuthenticated: !!localStorage.getItem('token'),
  isLoading: false,
  error: null,

  // Register new user
  register: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      const data = await authAPI.register(email, password);
      localStorage.setItem('token', data.access_token);
      set({ token: data.access_token, isAuthenticated: true, isLoading: false });
      
      // Fetch user profile
      const profile = await userAPI.getProfile();
      set({ user: profile });
      
      return { success: true };
    } catch (error) {
      const errorMessage = error.response?.data?.detail || 'Registration failed';
      set({ error: errorMessage, isLoading: false });
      return { success: false, error: errorMessage };
    }
  },

  // Login user
  login: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      const data = await authAPI.login(email, password);
      localStorage.setItem('token', data.access_token);
      set({ token: data.access_token, isAuthenticated: true, isLoading: false });
      
      // Fetch user profile
      const profile = await userAPI.getProfile();
      set({ user: profile });
      
      return { success: true };
    } catch (error) {
      const errorMessage = error.response?.data?.detail || 'Login failed';
      set({ error: errorMessage, isLoading: false });
      return { success: false, error: errorMessage };
    }
  },

  // Logout user
  logout: () => {
    localStorage.removeItem('token');
    set({ user: null, token: null, isAuthenticated: false, error: null });
  },

  // Load user profile
  loadUser: async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      set({ isAuthenticated: false, user: null });
      return;
    }

    set({ isLoading: true });
    try {
      const profile = await userAPI.getProfile();
      set({ user: profile, isAuthenticated: true, isLoading: false });
    } catch (error) {
      localStorage.removeItem('token');
      set({ user: null, token: null, isAuthenticated: false, isLoading: false });
    }
  },

  // Clear error
  clearError: () => set({ error: null }),
}));

export default useAuthStore;

