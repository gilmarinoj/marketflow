import api from './api';
import type { Customer } from '../types/order.types';
import type { ApiResponse, PaginatedApiResponse } from '../types/auth.types';

export const customerService = {
  getAll: async (page = 1, limit = 10): Promise<PaginatedApiResponse<Customer>> => {
    const response = await api.get<PaginatedApiResponse<Customer>>('/customers', {
      params: { page, limit },
    });
    return response.data;
  },

  create: async (data: Partial<Customer>): Promise<Customer> => {
    const response = await api.post<ApiResponse<Customer>>('/customers', data);
    return response.data.data;
  },
};
