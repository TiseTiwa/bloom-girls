import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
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
