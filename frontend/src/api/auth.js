import { apiClient } from './client';

export const authApi = {
  login: async (username, password) => {
    const formData = new URLSearchParams();
    formData.append('username', username);
    formData.append('password', password);
    
    const response = await apiClient.post('/auth/login', formData, {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
    });
    
    if (response.access_token) {
      apiClient.setToken(response.access_token);
    }
    return response;
  },

  register: async (username, password) => {
    return apiClient.post('/auth/register', { username, password });
  },

  logout: () => {
    apiClient.clearToken();
  },
};