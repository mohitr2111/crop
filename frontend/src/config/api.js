const API_CONFIG = {
  BASE_URL: process.env.REACT_APP_API_URL || 'http://localhost:5001/api',
  TIMEOUT: 30000,
  ENDPOINTS: {
    HEALTH: '/health',
    UPLOAD: '/upload',
    RESULTS: '/results',
    DISEASES: '/diseases'
  },
  UPLOAD: {
    MAX_SIZE: 10 * 1024 * 1024,
    ALLOWED_TYPES: ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/bmp', 'image/webp'],
    ALLOWED_EXTENSIONS: ['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.webp']
  }
};

export const getApiUrl = (endpoint) => {
  return `${API_CONFIG.BASE_URL}${endpoint}`;
};

export const isValidImageFile = (file) => {
  if (!file) return false;
  
  if (!API_CONFIG.UPLOAD.ALLOWED_TYPES.includes(file.type)) {
    return false;
  }
  
  const extension = file.name.toLowerCase().substring(file.name.lastIndexOf('.'));
  if (!API_CONFIG.UPLOAD.ALLOWED_EXTENSIONS.includes(extension)) {
    return false;
  }
  
  if (file.size > API_CONFIG.UPLOAD.MAX_SIZE) {
    return false;
  }
  
  return true;
};

export const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

export default API_CONFIG;
