
import api from './api';

const settingsService = {
  // Get all settings
  getSettings: async () => {
    const response = await api.get('/settings');
    return response.data;
  },

  // Update settings
  updateSettings: async (settingsData) => {
    const response = await api.put('/settings', settingsData);
    return response.data;
  },

  // Get business settings
  getBusinessSettings: async () => {
    const response = await api.get('/settings/business');
    return response.data;
  },

  // Update business settings
  updateBusinessSettings: async (data) => {
    const response = await api.put('/settings/business', data);
    return response.data;
  },

  // Get billing settings
  getBillingSettings: async () => {
    const response = await api.get('/settings/billing');
    return response.data;
  },

  // Update billing settings
  updateBillingSettings: async (data) => {
    const response = await api.put('/settings/billing', data);
    return response.data;
  },

  // Upload logo
  uploadLogo: async (file) => {
    const formData = new FormData();
    formData.append('logo', file);
    const response = await api.post('/settings/upload-logo', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    return response.data;
  },

  // Get next invoice number
  getNextInvoiceNumber: async () => {
    const response = await api.get('/settings/next-invoice-number');
    return response.data;
  },

  // Backup database
  backupDatabase: async () => {
    const response = await api.post('/settings/backup', {}, {
      responseType: 'blob'
    });
    return response.data;
  },
};

export default settingsService;