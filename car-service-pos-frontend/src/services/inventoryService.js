
import api from './api';

const inventoryService = {
  // Get all products
  getProducts: async (params = {}) => {
    const response = await api.get('/inventory/products', { params });
    return response.data;
  },

  // Get single product by ID
  getProductById: async (id) => {
    const response = await api.get(`/inventory/products/${id}`);
    return response.data;
  },

  // Create new product
  createProduct: async (productData) => {
    const response = await api.post('/inventory/products', productData);
    return response.data;
  },

  // Update product
  updateProduct: async (id, productData) => {
    const response = await api.put(`/inventory/products/${id}`, productData);
    return response.data;
  },

  // Delete product
  deleteProduct: async (id) => {
    const response = await api.delete(`/inventory/products/${id}`);
    return response.data;
  },

  // Adjust stock
  adjustStock: async (productId, adjustmentData) => {
    const response = await api.put(`/inventory/products/${productId}/adjust-stock`, adjustmentData);
    return response.data;
  },

  // Get stock alerts
  getStockAlerts: async () => {
    const response = await api.get('/inventory/stock-alerts');
    return response.data;
  },

  // Get low stock items
  getLowStockItems: async () => {
    const response = await api.get('/inventory/products', {
      params: { lowStock: true }
    });
    return response.data;
  },

  // Get product categories
  getCategories: async () => {
    const response = await api.get('/inventory/categories');
    return response.data;
  },

  // Create category
  createCategory: async (categoryData) => {
    const response = await api.post('/inventory/categories', categoryData);
    return response.data;
  },

  // Get suppliers
  getSuppliers: async () => {
    const response = await api.get('/inventory/suppliers');
    return response.data;
  },

  // Create supplier
  createSupplier: async (supplierData) => {
    const response = await api.post('/inventory/suppliers', supplierData);
    return response.data;
  },

  // Get stock history
  getStockHistory: async (productId) => {
    const response = await api.get(`/inventory/products/${productId}/history`);
    return response.data;
  },

  // Search products
  searchProducts: async (searchTerm) => {
    const response = await api.get('/inventory/products', {
      params: { search: searchTerm }
    });
    return response.data;
  },

  // Get inventory value
  getInventoryValue: async () => {
    const response = await api.get('/inventory/value');
    return response.data;
  },
};

export default inventoryService;

