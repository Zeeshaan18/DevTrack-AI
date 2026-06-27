import axios from 'axios';
import toast from 'react-hot-toast';

const API = axios.create({
  baseURL: '/api',
  withCredentials: true, // send HTTP-only cookies
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor to attach Bearer token if stored in localStorage (fallback for mobile/cross-origin)
API.interceptors.request.use(
  (config) => {
    const user = JSON.parse(localStorage.getItem('devtrack_user') || 'null');
    if (user && user.token) {
      config.headers.Authorization = `Bearer ${user.token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Global Error Response Interceptor
API.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.message || 'Something went wrong. Please try again.';
    if (error.response?.status === 401) {
      // Avoid redirecting endlessly if checking initial profile
      if (!window.location.pathname.includes('/login') && !window.location.pathname.includes('/register')) {
        localStorage.removeItem('devtrack_user');
      }
    }
    return Promise.reject(error);
  }
);

export default API;
