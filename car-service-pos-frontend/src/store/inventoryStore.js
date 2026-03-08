
import { create } from 'zustand';

export const useInventoryStore = create((set) => ({
  products: [],
  categories: [],
  lowStockItems: [],
  selectedProduct: null,
  loading: false,
  error: null,

  // Set products
  setProducts: (products) => set({ products }),

  // Add product
  addProduct: (product) => set((state) => ({
    products: [product, ...state.products]
  })),

  // Update product
  updateProduct: (id, updatedProduct) => set((state) => ({
    products: state.products.map((product) =>
      product.id === id ? { ...product, ...updatedProduct } : product
    )
  })),

  // Remove product
  removeProduct: (id) => set((state) => ({
    products: state.products.filter((product) => product.id !== id)
  })),

  // Update stock
  updateStock: (id, newStock) => set((state) => ({
    products: state.products.map((product) =>
      product.id === id ? { ...product, currentStock: newStock } : product
    )
  })),

  // Set categories
  setCategories: (categories) => set({ categories }),

  // Set low stock items
  setLowStockItems: (items) => set({ lowStockItems: items }),

  // Select product
  selectProduct: (product) => set({ selectedProduct: product }),

  // Clear selection
  clearSelection: () => set({ selectedProduct: null }),

  // Set loading
  setLoading: (loading) => set({ loading }),

  // Set error
  setError: (error) => set({ error }),

  // Clear error
  clearError: () => set({ error: null }),
}));

