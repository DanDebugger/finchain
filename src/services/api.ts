import axios from 'axios';
import type { ApiResponse, LoginRequest, RegisterRequest, AuthResponse } from '../types/api.types';
import type { Transaction, Balance, TransactionRequest } from '../types/blockchain.types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle network errors gracefully
    if (!error.response) {
      console.error('Network error:', error.message);
      // Don't redirect on network errors, just log
      return Promise.reject({
        message: 'Network error. Please check your connection.',
        isNetworkError: true
      });
    }
    
    if (error.response?.status === 401) {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('demo_user');
      localStorage.removeItem('wallet_address');
      // Redirect to landing page if not already there
      if (window.location.pathname !== '/' && window.location.pathname !== '/login') {
        window.location.href = '/';
      }
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authApi = {
  login: async (data: LoginRequest): Promise<ApiResponse<AuthResponse>> => {
    const response = await api.post('/auth/login', data);
    return response.data;
  },
  
  register: async (data: RegisterRequest): Promise<ApiResponse<AuthResponse>> => {
    const response = await api.post('/auth/register', data);
    return response.data;
  },
  
  logout: async (): Promise<void> => {
    await api.post('/auth/logout');
    localStorage.removeItem('auth_token');
  },
  
  getProfile: async () => {
    const response = await api.get('/auth/profile');
    return response.data;
  },
  
  updateProfile: async (data: { name?: string; email?: string; profileImage?: string }): Promise<ApiResponse<any>> => {
    const response = await api.put('/auth/update-profile', data);
    return response.data;
  }
};

// Wallet API
export const walletApi = {
  connect: async (provider: string): Promise<ApiResponse<{ address: string }>> => {
    const response = await api.post('/wallet/connect', { provider });
    return response.data;
  },
  
  disconnect: async (): Promise<void> => {
    await api.post('/wallet/disconnect');
  },
  
  getBalance: async (): Promise<ApiResponse<Balance>> => {
    const response = await api.get('/wallet/balance');
    return response.data;
  },
  
  addFunds: async (amount: number, currency: string): Promise<ApiResponse<{ amount: number; currency: string }>> => {
    const response = await api.post('/wallet/add-funds', { amount, currency });
    return response.data;
  },
  
  getTransactions: async (limit = 20, offset = 0): Promise<ApiResponse<Transaction[]>> => {
    const response = await api.get('/wallet/transactions', {
      params: { limit, offset }
    });
    return response.data;
  }
};

// Transaction API
export const transactionApi = {
  send: async (data: TransactionRequest): Promise<ApiResponse<Transaction>> => {
    const response = await api.post('/transactions/send', data);
    return response.data;
  },
  
  getById: async (id: string): Promise<ApiResponse<Transaction>> => {
    const response = await api.get(`/transactions/${id}`);
    return response.data;
  },
  
  getStatus: async (hash: string): Promise<ApiResponse<{ status: string }>> => {
    const response = await api.get(`/transactions/status/${hash}`);
    return response.data;
  }
};

// Blockchain API
export const blockchainApi = {
  getNetworkInfo: async () => {
    const response = await api.get('/blockchain/network');
    return response.data;
  },
  
  estimateGas: async (data: TransactionRequest) => {
    const response = await api.post('/blockchain/estimate-gas', data);
    return response.data;
  }
};

export default api;
