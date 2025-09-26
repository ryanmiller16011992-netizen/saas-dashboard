import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:4000/api',
});

export const fetchRevenue = (params = {}) => api.get('/revenue', { params });
export const fetchUsers = (params = {}) => api.get('/users', { params });
export const fetchChurn = (params = {}) => api.get('/users/churn', { params });
export const fetchUsage = (params = {}) => api.get('/usage', { params });
export const fetchMarketing = (params = {}) => api.get('/marketing', { params });