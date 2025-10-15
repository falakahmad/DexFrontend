import axios from 'axios';

// Base API configuration
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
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
    // Only handle 401 errors for auth endpoints, not wallet endpoints
    if (error.response?.status === 401 && error.config?.url?.includes('/auth/')) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Types
export interface User {
  _id: string;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
  isActive: boolean;
  isEmailVerified: boolean;
  emailVerifiedAt: string | null;
  lastLogin: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Wallet {
  walletId: string;
  address: string;
  publicKey: string;
  checksumAddress: string;
  derivationPath: string;
  walletType: string;
  standard: string;
  compatibleNetworks: string[];
  createdAt: string;
  isActive: boolean;
}

export interface WalletDetails extends Wallet {
  privateKey: string;
  mnemonic: string;
}

export interface Transaction {
  hash: string;
  from: string;
  to: string;
  value: string;
  timestamp: string;
  blockNumber: number;
  status: 'success' | 'pending' | 'failed';
  type: 'sent' | 'received';
  network?: string;
  gasUsed?: string;
}

export interface Balance {
  address: string;
  balance: string;
  network: string;
}

export interface SendTransactionData {
  to: string;
  amount: string;
  walletPin: string;
  network?: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    user: User;
    token: string;
  };
}

export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
}

// Auth API functions
export const authAPI = {
  // Register user
  register: async (userData: {
    username: string;
    email: string;
    password: string;
    firstName: string;
    lastName: string;
  }) => {
    const response = await api.post('/auth/register', userData);
    return response.data;
  },

  // Verify email OTP
  verifyEmail: async (data: { email: string; otp: string }) => {
    const response = await api.post('/auth/verify-email', data);
    return response.data;
  },

  // Login user
  login: async (credentials: { email: string; password: string }) => {
    const response = await api.post('/auth/login', credentials);
    return response.data;
  },

  // Logout user
  logout: async () => {
    const response = await api.post('/auth/logout');
    return response.data;
  },

  // Get user profile
  getProfile: async (): Promise<ApiResponse<{ user: User }>> => {
    const response = await api.get('/auth/profile');
    return response.data;
  },

  // Update user profile
  updateProfile: async (data: {
    firstName?: string;
    lastName?: string;
    username?: string;
  }) => {
    const response = await api.put('/auth/profile', data);
    return response.data;
  },

  // Change password
  changePassword: async (data: {
    currentPassword: string;
    newPassword: string;
  }) => {
    const response = await api.put('/auth/change-password', data);
    return response.data;
  },

  // Send forgot password OTP
  sendForgotPasswordOTP: async (data: { email: string }) => {
    const response = await api.post('/auth/forgot-password', data);
    return response.data;
  },

  // Reset password with OTP
  resetPassword: async (data: {
    email: string;
    otp: string;
    newPassword: string;
  }) => {
    const response = await api.post('/auth/reset-password', data);
    return response.data;
  },

  // Setup wallet PIN
  setupWalletPin: async (data: { walletPin: string }) => {
    const response = await api.post('/auth/setup-wallet-pin', data);
    return response.data;
  },

  // Change wallet PIN
  changeWalletPin: async (data: {
    currentPin: string;
    newPin: string;
  }) => {
    const response = await api.post('/auth/change-wallet-pin', data);
    return response.data;
  },
};

// Wallet API functions
export const walletAPI = {
  // Generate new wallet
  generateWallet: async (data: {
    walletType?: string;
    walletPin: string;
  }) => {
    const response = await api.post('/wallet/generate', data);
    return response.data;
  },

  // Retrieve wallet details
  retrieveWallet: async (address: string, walletPin: string) => {
    const response = await api.post(`/wallet/retrieve/${address}`, {
      walletPin,
    });
    return response.data;
  },

  // Get user's wallet list
  getWalletList: async (): Promise<ApiResponse<Wallet[]>> => {
    const response = await api.get('/wallet/list');
    return response.data;
  },

  // Send transaction
  sendTransaction: async (data: SendTransactionData): Promise<ApiResponse<Transaction>> => {
    const response = await api.post('/wallet/send-transaction', data);
    return response.data;
  },

  // Get wallet balance
  getBalance: async (address: string, network: string = 'ethereum'): Promise<ApiResponse<Balance>> => {
    const response = await api.get(`/wallet/balance/${address}?network=${network}`);
    return response.data;
  },

  // Get transaction history
  getTransactionHistory: async (address: string, network: string = 'ethereum', limit: number = 10): Promise<ApiResponse<Transaction[]>> => {
    const response = await api.get(`/wallet/transactions/${address}?network=${network}&limit=${limit}`);
    return response.data;
  },
};

// Health check
export const healthCheck = async () => {
  const response = await api.get('/health');
  return response.data;
};

export default api;

