import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Product services
export const productService = {
  getAllProducts: () => apiClient.get('/products'),
  getProduct: (id) => apiClient.get(`/products/${id}`),
  createProduct: (data) => apiClient.post('/products', data),
  authenticateProduct: (id) => apiClient.post(`/products/${id}/authenticate`),
  updateProductStatus: (id, status) => apiClient.put(`/products/${id}/status`, { status })
};

// Location services
export const locationService = {
  recordLocation: (data) => apiClient.post('/locations', data),
  getProductLocations: (productId) => apiClient.get(`/locations/${productId}`)
};

// Alert services
export const alertService = {
  createAlert: (data) => apiClient.post('/alerts', data),
  getProductAlerts: (productId) => apiClient.get(`/alerts/${productId}`),
  resolveAlert: (productId, alertIndex) => 
    apiClient.put(`/alerts/${productId}/${alertIndex}/resolve`)
};

export default apiClient;
