import { apiRequest } from './client';

export const authApi = {
  getHealth: () => apiRequest('/health', { method: 'GET' }),
  register: (payload) =>
    apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  login: (payload) =>
    apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  forgotPassword: (payload) =>
    apiRequest('/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  getCurrentUser: () => apiRequest('/auth/me', { method: 'GET' }),
};
