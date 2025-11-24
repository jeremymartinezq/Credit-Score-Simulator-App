import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ========== AUTH ENDPOINTS ==========

export const authAPI = {
  register: async (email, password) => {
    const response = await api.post('/api/auth/register', { email, password });
    return response.data;
  },

  login: async (email, password) => {
    const response = await api.post('/api/auth/login', { email, password });
    return response.data;
  },
};

// ========== USER ENDPOINTS ==========

export const userAPI = {
  getProfile: async () => {
    const response = await api.get('/api/profile');
    return response.data;
  },
};

// ========== SIMULATION ENDPOINTS ==========

export const simulationAPI = {
  runSimulation: async (simulationData) => {
    const response = await api.post('/api/simulate', simulationData);
    return response.data;
  },

  getSimulations: async (limit = 20, offset = 0) => {
    const response = await api.get('/api/simulations', {
      params: { limit, offset },
    });
    return response.data;
  },

  getSimulation: async (simulationId) => {
    const response = await api.get(`/api/simulations/${simulationId}`);
    return response.data;
  },
};

export default api;

