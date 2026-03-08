
import api from './api';

const vehicleService = {
  // Get all vehicles
  getVehicles: async (params = {}) => {
    const response = await api.get('/vehicles', { params });
    return response.data;
  },

  // Get single vehicle by ID
  getVehicleById: async (id) => {
    const response = await api.get(`/vehicles/${id}`);
    return response.data;
  },

  // Get vehicles by customer
  getVehiclesByCustomer: async (customerId) => {
    const response = await api.get('/vehicles', {
      params: { customerId }
    });
    return response.data;
  },

  // Create new vehicle
  createVehicle: async (vehicleData) => {
    const response = await api.post('/vehicles', vehicleData);
    return response.data;
  },

  // Update vehicle
  updateVehicle: async (id, vehicleData) => {
    const response = await api.put(`/vehicles/${id}`, vehicleData);
    return response.data;
  },

  // Delete vehicle
  deleteVehicle: async (id) => {
    const response = await api.delete(`/vehicles/${id}`);
    return response.data;
  },

  // Get vehicle service history
  getVehicleHistory: async (id) => {
    const response = await api.get(`/vehicles/${id}/history`);
    return response.data;
  },

  // Search vehicles
  searchVehicles: async (searchTerm) => {
    const response = await api.get('/vehicles', {
      params: { search: searchTerm }
    });
    return response.data;
  },
};

export default vehicleService;



