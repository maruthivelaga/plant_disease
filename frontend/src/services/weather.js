import api from './api';

export const weatherService = {
  // Get current weather
  async getCurrentWeather(lat = null, lon = null, location = null) {
    try {
      const params = {};
      if (lat) params.lat = lat;
      if (lon) params.lon = lon;
      if (location) params.location = location;

      const response = await api.get('/weather/current', { params });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Get disease risk assessment
  async getDiseaseRisk(plantType = 'general', location = null) {
    try {
      const params = { plantType };
      if (location) params.location = location;

      const response = await api.get('/weather/risk', { params });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Get weather forecast
  async getForecast(lat = null, lon = null, days = 5) {
    try {
      const params = { days };
      if (lat) params.lat = lat;
      if (lon) params.lon = lon;

      const response = await api.get('/weather/forecast', { params });
      return response.data;
    } catch (error) {
      throw error;
    }
  }
};

// Export individual functions
export const { getCurrentWeather, getDiseaseRisk, getForecast } = weatherService;
