import { create } from 'zustand';
import { Product, Box, Statistics } from '@/api/api';
import { productApi, boxApi, reportApi } from '@/api/api';
import { showNotification } from '@/utils/notifications';

interface ProductState {
  products: Product[];
  boxes: Box[];
  statistics: Statistics | null;
  loading: boolean;
  error: string | null;
  searchQuery: string;
  
  fetchProducts: (search?: string) => Promise<void>;
  fetchBoxes: () => Promise<void>;
  fetchStatistics: () => Promise<void>;
  addProduct: (name: string) => Promise<void>;
  deleteProduct: (id: number) => Promise<void>;
  deleteBox: (id: number) => Promise<void>;
  generateReport: () => Promise<void>;
}

export const useProductStore = create<ProductState>((set, get) => ({
  products: [],
  boxes: [],
  statistics: null,
  loading: false,
  error: null,
  searchQuery: '',

  fetchProducts: async (search?: string) => {
    try {
      set({ loading: true, error: null, searchQuery: search || '' });
      const response = await productApi.getAll(search);
      set({ products: response.data, loading: false });
    } catch (error: any) {
      set({ 
        error: error.response?.data?.message || 'Ошибка загрузки продуктов',
        loading: false 
      });
    }
  },

  fetchBoxes: async () => {
    try {
      const response = await boxApi.getAll();
      set({ boxes: response.data });
    } catch (error: any) {
      set({ 
        error: error.response?.data?.message || 'Ошибка загрузки коробок'
      });
    }
  },

  fetchStatistics: async () => {
    try {
      const response = await productApi.getStatistics();
      set({ statistics: response.data });
    } catch (error: any) {
      set({ 
        error: error.response?.data?.message || 'Ошибка загрузки статистики'
      });
    }
  },

  addProduct: async (name: string) => {
    try {
      set({ loading: true, error: null });
      const response = await productApi.create(name);
      const product = response.data;
      
      const searchQuery = get().searchQuery;
      await get().fetchProducts(searchQuery || undefined);
      await get().fetchBoxes();
      await get().fetchStatistics();
      
      const boxes = get().boxes;
      const box = boxes.find(b => b.id === product.boxId);
      const boxName = box?.name || 'новую коробку';
      
      set({ loading: false });
      
      showNotification('success', `Продукт "${name}" добавлен в ${boxName}`, 5000);
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Ошибка добавления продукта';
      
      set({ 
        error: errorMessage,
        loading: false 
      });
      
      if (errorMessage.includes('уже существует')) {
        showNotification('error', `Продукт "${name}" уже существует!`, 5000);
      } else {
        showNotification('error', errorMessage, 5000);
      }
      
      throw error;
    }
  },

  deleteProduct: async (id: number) => {
    try {
      set({ loading: true, error: null });
      await productApi.delete(id);
      const searchQuery = get().searchQuery;
      await get().fetchProducts(searchQuery || undefined);
      await get().fetchBoxes();
      await get().fetchStatistics();
      set({ loading: false });
    } catch (error: any) {
      set({ 
        error: error.response?.data?.message || 'Ошибка удаления продукта',
        loading: false 
      });
    }
  },

  deleteBox: async (id: number) => {
    try {
      set({ loading: true, error: null });
      await boxApi.delete(id);
      const searchQuery = get().searchQuery;
      await get().fetchProducts(searchQuery || undefined);
      await get().fetchBoxes();
      await get().fetchStatistics();
      set({ loading: false });
    } catch (error: any) {
      set({ 
        error: error.response?.data?.message || 'Ошибка удаления коробки',
        loading: false 
      });
    }
  },

  generateReport: async () => {
    try {
      set({ loading: true, error: null });
      const response = await reportApi.generate();
      const report = response.data;
      
      const dataStr = JSON.stringify(report, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(dataBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `report-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      
      set({ loading: false });
    } catch (error: any) {
      set({ 
        error: error.response?.data?.message || 'Ошибка генерации отчета',
        loading: false 
      });
    }
  },
}));
