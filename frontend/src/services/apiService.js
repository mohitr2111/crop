import axios from 'axios';
import API_CONFIG, { getApiUrl } from '../config/api';

const apiClient = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: API_CONFIG.TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use(
  (config) => {
    console.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('API Request Error:', error);
    return Promise.reject(error);
  }
);

apiClient.interceptors.response.use(
  (response) => {
    console.log(`API Response: ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error('API Response Error:', error);
    
    if (error.code === 'ECONNREFUSED' || error.message.includes('Network Error')) {
      error.userMessage = 'Unable to connect to the server. Please check if the backend is running on port 5001.';
    } else if (error.response) {
      const status = error.response.status;
      const data = error.response.data;
      
      switch (status) {
        case 400:
          error.userMessage = data?.detail || data?.message || 'Bad request. Please check your input.';
          break;
        case 404:
          error.userMessage = 'Resource not found.';
          break;
        case 500:
          error.userMessage = data?.detail || data?.message || 'Server error. Please try again later.';
          break;
        default:
          error.userMessage = data?.detail || data?.message || `Server error (${status})`;
      }
    } else {
      error.userMessage = 'An unexpected error occurred. Please try again.';
    }
    
    return Promise.reject(error);
  }
);

export const apiService = {
  async checkHealth() {
    try {
      const response = await apiClient.get(API_CONFIG.ENDPOINTS.HEALTH);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  async uploadImage(file, cropName = '') {
    try {
      const formData = new FormData();
      formData.append('image', file);
      if (cropName.trim()) {
        formData.append('cropName', cropName.trim());
      }

      const response = await apiClient.post(API_CONFIG.ENDPOINTS.UPLOAD, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  async getPredictionHistory() {
    try {
      const response = await apiClient.get(API_CONFIG.ENDPOINTS.RESULTS);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  async getPredictionById(id) {
    try {
      const response = await apiClient.get(`${API_CONFIG.ENDPOINTS.RESULTS}/${id}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  async deletePrediction(id) {
    try {
      const response = await apiClient.delete(`${API_CONFIG.ENDPOINTS.RESULTS}/${id}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  async getDiseases() {
    try {
      const response = await apiClient.get(API_CONFIG.ENDPOINTS.DISEASES);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  async getAvailableModels() {
    try {
      const response = await apiClient.get('/models');
      return response.data;
    } catch (error) {
      console.error('Backend not available, trying ML service directly:', error);
      try {
        const mlResponse = await fetch('http://localhost:8000/models');
        const mlData = await mlResponse.json();
        return mlData;
      } catch (mlError) {
        console.error('ML service also unavailable:', mlError);
        return {
          models: ['tomato_disease_model'],
          total: 1
        };
      }
    }
  },

  async predictWithModel(modelName, file) {
    try {
      const formData = new FormData();
      formData.append('image', file);

      const response = await apiClient.post(`/model/${modelName}/predict`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      
      return response.data;
    } catch (error) {
      throw error;
    }
  }
};

export const handleApiError = (error, defaultMessage = 'An error occurred') => {
  const message = error.userMessage || error.message || defaultMessage;
  console.error('API Error:', error);
  return message;
};

export default apiService;
