import apiClient from '@/services/api/apiClient';
import { API_ENDPOINTS } from '@/services/api/apiEndpoints';

export const packageApi = {
  // The listing endpoint is a POST that takes its options (page, pageSize) in the body.
  async getAll(filters = {}) {
    const response = await apiClient.post(API_ENDPOINTS.packages.list, filters);
    return response.data;
  },

  async getBySlug(slug) {
    const response = await apiClient.get(
      API_ENDPOINTS.packages.details(encodeURIComponent(slug)),
    );
    return response.data;
  },
};
