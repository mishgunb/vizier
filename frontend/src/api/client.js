import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api/v1';

class ApiClient {
  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      headers: { 'Content-Type': 'application/json' },
      timeout: 30000,
    });
  }

  setToken(token) {
    this.client.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    localStorage.setItem('access_token', token);
  }

  loadToken() {
    const token = localStorage.getItem('access_token');
    if (token) this.setToken(token);
    return token;
  }

  clearToken() {
    delete this.client.defaults.headers.common['Authorization'];
    localStorage.removeItem('access_token');
  }

  async post(endpoint, data, config = {}) {
    const response = await this.client.post(endpoint, data, config);
    return response.data;
  }

  async get(endpoint) {
    const response = await this.client.get(endpoint);
    return response.data;
  }
}

export const apiClient = new ApiClient();