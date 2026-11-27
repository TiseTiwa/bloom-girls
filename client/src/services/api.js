import axios from 'axios';

// Determine API base URL:
// 1. Use VITE_API_URL if set (best case — env var baked at build time)
// 2. If in production (not localhost), fall back to Render backend
// 3. In local dev, use '/api' (Vite proxy handles it)
const getBaseURL = () => {
  if (import.meta.env.VITE_API_URL) return import.meta.env.VITE_API_URL;
  if (typeof window !== 'undefined' && window.location.hostname !== 'localhost') {
    return 'https://bloom-girls.onrender.com/api';
  }
  return '/api';
};

const api = axios.create({
  baseURL: getBaseURL(),
  headers: { 'Content-Type': 'application/json' },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('bloom-token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle 401 responses — but not for the /auth/me check (AuthContext handles that)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const isAuthCheck = error.config?.url === '/auth/me';
    if (error.response?.status === 401 && window.location.pathname.startsWith('/admin') && !isAuthCheck) {
      localStorage.removeItem('bloom-token');
      window.location.href = '/admin/login';
    }
    return Promise.reject(error);
  }
);

export default api;
