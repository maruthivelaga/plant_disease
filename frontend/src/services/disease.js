import api from './api';

export const diseaseService = {
  // Analyze plant image
  async analyzeImage(imageFile, plantType, location = null, notes = '') {
    try {
      const formData = new FormData();
      formData.append('image', imageFile);
      formData.append('plantType', plantType);
      if (location) {
        formData.append('location', JSON.stringify(location));
      }
      if (notes) {
        formData.append('notes', notes);
      }

      const response = await api.post('/disease/analyze', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Get detection history
  async getHistory(filters = {}) {
    try {
      const params = new URLSearchParams();

      if (filters.page) params.append('page', filters.page);
      if (filters.limit) params.append('limit', filters.limit);
      if (filters.plantType) params.append('plantType', filters.plantType);
      if (filters.status) params.append('status', filters.status);
      if (filters.startDate) params.append('startDate', filters.startDate);
      if (filters.endDate) params.append('endDate', filters.endDate);

      const response = await api.get(`/disease/history?${params.toString()}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Get single detection
  async getDetection(id) {
    try {
      const response = await api.get(`/disease/${id}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Update detection status
  async updateStatus(id, status, notes = '') {
    try {
      const response = await api.put(`/disease/${id}/status`, { status, notes });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Delete detection
  async deleteDetection(id) {
    try {
      const response = await api.delete(`/disease/${id}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  }
};

// Export individual functions
export const { 
  analyzeImage, 
  getHistory, 
  getDetection, 
  updateStatus, 
  deleteDetection 
} = diseaseService;
