import axios from 'axios';
import { getToken } from './auth';

// Shared Axios instance. Base URL comes from the environment so it can differ
// between local dev, staging, and production.
const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: false,
});

// Request interceptor: attach the auth token when present.
api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor: normalize errors into a consistent shape so callers
// can rely on `error.message` being human-readable.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error?.response?.data?.message ??
      error?.message ??
      'An unexpected error occurred';
    return Promise.reject(new Error(message));
  }
);

export default api;
