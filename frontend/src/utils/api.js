import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (data) => apiClient.post('/auth/register', data),
  login: (data) => apiClient.post('/auth/login', data),
};

export const userAPI = {
  getProfile: () => apiClient.get('/users/profile'),
  updateProfile: (data) => apiClient.put('/users/profile', data),
};

export const healthDataAPI = {
  submit: (data) => apiClient.post('/health-data/submit', data),
  getMyData: (days) => apiClient.get(`/health-data/my-data?days=${days}`),
  getStats: (days) => apiClient.get(`/health-data/stats?days=${days}`),
};

export const alertsAPI = {
  getAlerts: () => apiClient.get('/alerts'),
  markAsRead: (alertId) => apiClient.put(`/alerts/${alertId}/read`),
  getUnreadCount: () => apiClient.get('/alerts/unread/count'),
};

export const appointmentAPI = {
  book: (data) => apiClient.post('/appointments', data),
  getMyAppointments: (userId) => apiClient.get(`/appointments?userId=${userId}`),
};

export const adminAPI = {
  getAllUsers: () => apiClient.get('/admin/users'),
  getCityStats: (city, days) => apiClient.get(`/admin/city-stats/${city}?days=${days}`),
  getHighRiskReport: () => apiClient.get('/admin/high-risk-report'),
  getAlertsSummary: () => apiClient.get('/admin/alerts-summary'),
  getMonthlyReport: (month, year) => apiClient.get(`/admin/monthly-report/${month}/${year}`),
};

export const messagesAPI = {
  send: (data) => apiClient.post('/messages/send', data),
  getInbox: () => apiClient.get('/messages/inbox'),
  getSent: () => apiClient.get('/messages/sent'),
  markAsRead: (messageId) => apiClient.put(`/messages/${messageId}/read`),
  delete: (messageId) => apiClient.delete(`/messages/${messageId}`),
  getUnreadCount: () => apiClient.get('/messages/unread/count'),
};

export const recommendationsAPI = {
  get: () => apiClient.get('/recommendations'),
  create: (data) => apiClient.post('/recommendations', data),
  complete: (recommendationId) => apiClient.put(`/recommendations/${recommendationId}/complete`),
  delete: (recommendationId) => apiClient.delete(`/recommendations/${recommendationId}`),
};

export const reportsAPI = {
  generate: (data) => apiClient.post('/reports/generate', data),
  getAll: () => apiClient.get('/reports'),
  getById: (reportId) => apiClient.get(`/reports/${reportId}`),
};

export default apiClient;
