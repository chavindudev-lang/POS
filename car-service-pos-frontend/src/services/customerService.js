
import api from './api';

const customerService = {
  // Get all customers with pagination and search
  getCustomers: async (params = {}) => {
    const response = await api.get('/customers', { params });
    return response.data;
  },

  // Get single customer by ID
  getCustomerById: async (id) => {
    const response = await api.get(`/customers/${id}`);
    return response.data;
  },

  // Create new customer
  createCustomer: async (customerData) => {
    const response = await api.post('/customers', customerData);
    return response.data;
  },

  // Update customer
  updateCustomer: async (id, customerData) => {
    const response = await api.put(`/customers/${id}`, customerData);
    return response.data;
  },

  // Delete customer
  deleteCustomer: async (id) => {
    const response = await api.delete(`/customers/${id}`);
    return response.data;
  },

  // Search customers
  searchCustomers: async (searchTerm) => {
    const response = await api.get('/customers', {
      params: { search: searchTerm }
    });
    return response.data;
  },

  // Get customer service history
  getCustomerHistory: async (id) => {
    const response = await api.get(`/customers/${id}/history`);
    return response.data;
  },

  // Get customer statistics
  getCustomerStats: async (id) => {
    const response = await api.get(`/customers/${id}/stats`);
    return response.data;
  },
};

export default customerService;



