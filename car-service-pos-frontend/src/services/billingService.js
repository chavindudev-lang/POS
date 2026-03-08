
import api from './api';

const billingService = {
  // Get all invoices
  getInvoices: async (params = {}) => {
    const response = await api.get('/invoices', { params });
    return response.data;
  },

  // Get single invoice by ID
  getInvoiceById: async (id) => {
    const response = await api.get(`/invoices/${id}`);
    return response.data;
  },

  // Create new invoice
  createInvoice: async (invoiceData) => {
    const response = await api.post('/invoices', invoiceData);
    return response.data;
  },

  // Update invoice
  updateInvoice: async (id, invoiceData) => {
    const response = await api.put(`/invoices/${id}`, invoiceData);
    return response.data;
  },

  // Delete invoice
  deleteInvoice: async (id) => {
    const response = await api.delete(`/invoices/${id}`);
    return response.data;
  },

  // Process payment
  processPayment: async (invoiceId, paymentData) => {
    const response = await api.post(`/invoices/${invoiceId}/pay`, paymentData);
    return response.data;
  },

  // Get invoice by number
  getInvoiceByNumber: async (invoiceNumber) => {
    const response = await api.get(`/invoices/number/${invoiceNumber}`);
    return response.data;
  },

  // Print invoice
  printInvoice: async (id) => {
    const response = await api.get(`/invoices/${id}/print`, {
      responseType: 'blob'
    });
    return response.data;
  },

  // Email invoice
  emailInvoice: async (id, emailData) => {
    const response = await api.post(`/invoices/${id}/email`, emailData);
    return response.data;
  },

  // Get payment methods
  getPaymentMethods: async () => {
    const response = await api.get('/payment-methods');
    return response.data;
  },

  // Get invoice summary
  getInvoiceSummary: async (params = {}) => {
    const response = await api.get('/invoices/summary', { params });
    return response.data;
  },
};

export default billingService;