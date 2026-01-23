import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api/fhir';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// API functions
export const observationAPI = {
  // Create new observation
  create: async (data) => {
    const response = await api.post('/observation', data);
    return response.data;
  },

  // Get all observations with optional filters
  getAll: async (filters = {}) => {
    const params = new URLSearchParams();
    
    if (filters.search) params.append('search', filters.search);
    if (filters.category) params.append('category', filters.category);
    if (filters.patientId) params.append('patientId', filters.patientId);

    const response = await api.get(`/observation?${params.toString()}`);
    return response.data;
  },

  // Get single observation by ID
  getById: async (id) => {
    const response = await api.get(`/observation/${id}`);
    return response.data;
  },
};

export default api;