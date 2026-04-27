import { apiClient } from './client';

export const chatApi = {
  searchSuppliers: async (query, documentId = null) => {
    return apiClient.post('/chat/', { query, document_id: documentId });
  },
};