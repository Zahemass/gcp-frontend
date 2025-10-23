// src/services/api.service.ts
// ✅ Centralized API setup with mock toggle and environment support

import axios from 'axios';

// Load from environment variables
const baseURL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:3000/api/v1';
const USE_MOCK = process.env.REACT_APP_USE_MOCK === 'true'; // controlled from .env

// -------------------------
// ⚙️ Mock API (design mode)
// -------------------------
const mockApi = {
  get: async (url: string) => {
    console.log(`[MOCK GET] ${url}`);
    return { data: {} };
  },
  post: async (url: string, body?: any) => {
    console.log(`[MOCK POST] ${url}`, body);
    return { data: {} };
  },
  put: async (url: string, body?: any) => {
    console.log(`[MOCK PUT] ${url}`, body);
    return { data: {} };
  },
  delete: async (url: string) => {
    console.log(`[MOCK DELETE] ${url}`);
    return { data: {} };
  },
};

// -------------------------
// 🔗 Real Axios API (backend mode)
// -------------------------
const axiosApi = axios.create({
  baseURL,
  timeout: 30000,
  headers: { 'Content-Type': 'application/json' },
});

// Attach auth token if available
axiosApi.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Handle responses and errors
axiosApi.interceptors.response.use(
  (res) => res,
  (err) => {
    console.error('API Error:', err.response?.data || err.message);
    return Promise.reject(err);
  }
);

// ✅ Export whichever mode is active
export const api = USE_MOCK ? mockApi : axiosApi;

// For debugging
console.log(`🚀 API initialized in ${USE_MOCK ? 'MOCK' : 'LIVE'} mode → ${baseURL}`);
