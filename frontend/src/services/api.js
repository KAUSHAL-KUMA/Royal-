import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Himalayan Bike API calls
export const himalayanAPI = {
  // Get all Himalayan bikes
  getAll: () => api.get('/himalayan'),
  
  // Get Himalayan bike by ID
  getById: (id) => api.get(`/himalayan/${id}`),
  
  // Create new Himalayan bike
  create: (data) => api.post('/himalayan', data),
  
  // Update Himalayan bike
  update: (id, data) => api.put(`/himalayan/${id}`, data),
  
  // Delete Himalayan bike
  delete: (id) => api.delete(`/himalayan/${id}`),
  
  // Get by variant
  getByVariant: (variant) => api.get(`/himalayan/variant/${variant}`),
  
  // Get by availability
  getByAvailability: (availability) => api.get(`/himalayan/availability/${availability}`),
};

export default api;

