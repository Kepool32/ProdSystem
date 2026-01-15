import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface Product {
  id: number;
  name: string;
  boxId: number;
  box?: Box;
  createdAt: string;
}

export interface Box {
  id: number;
  name: string;
  products?: Product[];
  createdAt: string;
}

export interface Statistics {
  uniqueProducts: number;
  boxes: number;
  currentBoxProducts: number;
}

export interface Report {
  StartDate: string;
  EndDate: string;
  boxes: {
    name: string;
    products: string[];
  }[];
}

export const productApi = {
  getAll: (search?: string) => {
    const params = search ? { params: { search } } : {};
    return api.get<Product[]>('/products', params);
  },
  create: (name: string) => api.post<Product>('/products', { name }),
  delete: (id: number) => api.delete(`/products/${id}`),
  getStatistics: () => api.get<Statistics>('/products/statistics'),
};

export const boxApi = {
  getAll: () => api.get<Box[]>('/boxes'),
  delete: (id: number) => api.delete(`/boxes/${id}`),
};

export const reportApi = {
  generate: () => api.get<Report>('/reports'),
};

export default api;
