import axios from 'axios';

const API_BASE_URL = 'https://ai-customer-support-platform-fbti.onrender.com/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Har request ke saath automatically token bhejne ke liye
// Lekin login/signup requests me token nahi bhejna hai
api.interceptors.request.use((config) => {
  const isAuthRoute = config.url.includes('/login') || config.url.includes('/signup');
  const token = localStorage.getItem('access_token');

  if (token && !isAuthRoute) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;