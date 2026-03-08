
import api from './api';

const reportService = {
  // Dashboard statistics
  getDashboardStats: async () => {
    const response = await api.get('/dashboard/stats');
    return response.data;
  },

  // Daily summary
  getDailySummary: async (date) => {
    const response = await api.get('/reports/daily-summary', {
      params: { date }
    });
    return response.data;
  },

  // Monthly summary
  getMonthlySummary: async (month) => {
    const response = await api.get('/reports/monthly-summary', {
      params: { month }
    });
    return response.data;
  },

  // Yearly summary
  getYearlySummary: async (year) => {
    const response = await api.get('/reports/yearly-summary', {
      params: { year }
    });
    return response.data;
  },

  // Revenue report
  getRevenueReport: async (startDate, endDate) => {
    const response = await api.get('/reports/revenue', {
      params: { startDate, endDate }
    });
    return response.data;
  },

  // Expense report
  getExpenseReport: async (startDate, endDate) => {
    const response = await api.get('/reports/expenses', {
      params: { startDate, endDate }
    });
    return response.data;
  },

  // Service type distribution
  getServiceDistribution: async (startDate, endDate) => {
    const response = await api.get('/reports/service-distribution', {
      params: { startDate, endDate }
    });
    return response.data;
  },

  // Inventory value report
  getInventoryValue: async () => {
    const response = await api.get('/reports/inventory-value');
    return response.data;
  },

  // Employee performance
  getEmployeePerformance: async (params = {}) => {
    const response = await api.get('/reports/employee-performance', { params });
    return response.data;
  },

  // Customer report
  getCustomerReport: async (params = {}) => {
    const response = await api.get('/reports/customers', { params });
    return response.data;
  },

  // Payment method breakdown
  getPaymentMethodBreakdown: async (startDate, endDate) => {
    const response = await api.get('/reports/payment-methods', {
      params: { startDate, endDate }
    });
    return response.data;
  },

  // Top customers
  getTopCustomers: async (limit = 10) => {
    const response = await api.get('/reports/top-customers', {
      params: { limit }
    });
    return response.data;
  },

  // Top services
  getTopServices: async (limit = 10) => {
    const response = await api.get('/reports/top-services', {
      params: { limit }
    });
    return response.data;
  },

  // Export report
  exportReport: async (reportType, params = {}) => {
    const response = await api.get(`/reports/${reportType}/export`, {
      params,
      responseType: 'blob'
    });
    return response.data;
  },
};

export default reportService;

