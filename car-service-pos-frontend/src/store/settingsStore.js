
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useSettingsStore = create(
  persist(
    (set) => ({
      businessSettings: {
        name: 'AutoCare Service Center',
        address: '',
        phone: '',
        email: '',
        taxId: '',
        currency: 'USD',
      },
      billingSettings: {
        invoicePrefix: 'INV',
        startingNumber: 1,
        taxRate: 10,
        terms: 'Payment due within 30 days',
      },
      stockSettings: {
        lowStockThreshold: 20,
        alertEnabled: true,
      },
      theme: 'dark',
      language: 'en',

      // Update business settings
      updateBusinessSettings: (settings) =>
        set((state) => ({
          businessSettings: { ...state.businessSettings, ...settings },
        })),

      // Update billing settings
      updateBillingSettings: (settings) =>
        set((state) => ({
          billingSettings: { ...state.billingSettings, ...settings },
        })),

      // Update stock settings
      updateStockSettings: (settings) =>
        set((state) => ({
          stockSettings: { ...state.stockSettings, ...settings },
        })),

      // Set theme
      setTheme: (theme) => set({ theme }),

      // Set language
      setLanguage: (language) => set({ language }),
    }),
    {
      name: 'settings-storage',
    }
  )
);