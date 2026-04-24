import api from './api';
import type { Shipper } from '../types/order.types';
import type { PaginatedApiResponse } from '../types/auth.types';

export const shipperService = {
  getAll: async (page = 1, limit = 50): Promise<PaginatedApiResponse<Shipper>> => {
    const response = await api.get<PaginatedApiResponse<Shipper>>('/shippers', {
      params: { page, limit },
    });
    return response.data;
  },
};
