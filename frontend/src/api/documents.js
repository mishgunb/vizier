import { apiClient } from './client';

export const documentsApi = {
  upload: async (file) => {
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch(`${apiClient.client.defaults.baseURL}/documents/upload`, {
      method: 'POST',
      headers: { 'Authorization': apiClient.client.defaults.headers.common['Authorization'] },
      body: formData,
    });
    return response.json();
  },

  confirm: async (documentId, deadline) => {
    const formData = new FormData();
    if (deadline) formData.append('deadline', deadline);

    const response = await fetch(`${apiClient.client.defaults.baseURL}/documents/${documentId}/confirm`, {
      method: 'POST',
      headers: { 'Authorization': apiClient.client.defaults.headers.common['Authorization'] },
      body: formData,
    });
    return response.json();
  },
};