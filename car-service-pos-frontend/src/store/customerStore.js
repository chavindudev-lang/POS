
import { create } from 'zustand';

export const useCustomerStore = create((set) => ({
  customers: [],
  selectedCustomer: null,
  loading: false,
  error: null,

  // Set customers
  setCustomers: (customers) => set({ customers }),

  // Add customer
  addCustomer: (customer) => set((state) => ({
    customers: [customer, ...state.customers]
  })),

  // Update customer
  updateCustomer: (id, updatedCustomer) => set((state) => ({
    customers: state.customers.map((customer) =>
      customer.id === id ? { ...customer, ...updatedCustomer } : customer
    )
  })),

  // Remove customer
  removeCustomer: (id) => set((state) => ({
    customers: state.customers.filter((customer) => customer.id !== id)
  })),

  // Select customer
  selectCustomer: (customer) => set({ selectedCustomer: customer }),

  // Clear selection
  clearSelection: () => set({ selectedCustomer: null }),

  // Set loading
  setLoading: (loading) => set({ loading }),

  // Set error
  setError: (error) => set({ error }),

  // Clear error
  clearError: () => set({ error: null }),
}));

