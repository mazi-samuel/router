import axios from 'axios';

// Base API client for the Go backend
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8081/api/v1';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Attach JWT token to every request
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('transit_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle 401 globally
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('transit_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ========== Stops & Routes ==========
export const stopsAPI = {
  search: (query) => apiClient.get('/stops/search', { params: { q: query } }),
  nearby: (lat, lng, radius = 1000) =>
    apiClient.get('/stops/nearby', { params: { lat, lng, radius } }),
  getAll: () => apiClient.get('/stops'),
};

export const routesAPI = {
  plan: (fromStopId, toStopId) =>
    apiClient.post('/routes/plan', { from: fromStopId, to: toStopId }),
  getAll: () => apiClient.get('/routes'),
  getById: (id) => apiClient.get(`/routes/${id}`),
};

// ========== Fares ==========
export const faresAPI = {
  estimate: (routeId) => apiClient.get(`/fares/estimate/${routeId}`),
  report: (data) => apiClient.post('/fares/report', data),
  getTrends: () => apiClient.get('/fares/trends'),
};

// ========== Wallet ==========
export const walletAPI = {
  getBalance: () => apiClient.get('/wallet'),
  getHistory: (params) => apiClient.get('/wallet/history', { params }),
  topUp: (amount) => apiClient.post('/wallet/topup', { amount }),
};

// ========== Rewards ==========
export const rewardsAPI = {
  getProfile: () => apiClient.get('/rewards'),
  redeem: (rewardId) => apiClient.post(`/rewards/redeem/${rewardId}`),
  getMarketplace: () => apiClient.get('/rewards/marketplace'),
  getLeaderboard: () => apiClient.get('/rewards/leaderboard'),
};

// ========== Auth ==========
export const authAPI = {
  login: (email, password) => apiClient.post('/auth/login', { email, password }),
  register: (data) => apiClient.post('/auth/register', data),
  me: () => apiClient.get('/auth/me'),
};

// ========== Vehicles (live tracking) ==========
export const vehiclesAPI = {
  getActive: (routeId) => apiClient.get(`/vehicles/active`, { params: { route_id: routeId } }),
  updateLocation: (lat, lng) => apiClient.post('/vehicles/location', { lat, lng }),
};

export default apiClient;
