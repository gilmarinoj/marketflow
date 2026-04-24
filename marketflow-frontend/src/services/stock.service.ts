import api from './api';
import type { Stock } from '../types/order.types';
import type { PaginatedApiResponse } from '../types/auth.types';

export const stockService = {
  getAll: async (page = 1, limit = 10): Promise<PaginatedApiResponse<Stock>> => {
    const response = await api.get<PaginatedApiResponse<Stock>>('/stocks', {
      params: { page, limit },
    });
    return response.data;
  },
};
