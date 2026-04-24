import api from './api';
import type { Supplier } from '../types/product.types';
import type { ApiResponse } from '../types/auth.types';

export const supplierService = {
  getAll: async (): Promise<Supplier[]> => {
    const response = await api.get<ApiResponse<Supplier[]>>('/suppliers');
    return response.data.data;
  },
};
