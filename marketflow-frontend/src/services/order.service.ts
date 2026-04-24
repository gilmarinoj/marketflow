import api from './api';
import type { Order, CreateOrderDto } from '../types/order.types';
import type { ApiResponse, PaginatedApiResponse } from '../types/auth.types';

export const orderService = {
  getAll: async (page = 1, limit = 10): Promise<PaginatedApiResponse<Order>> => {
    const response = await api.get<PaginatedApiResponse<Order>>('/orders', {
      params: { page, limit },
    });
    return response.data;
  },

  getById: async (id: string): Promise<Order> => {
    const response = await api.get<ApiResponse<Order>>(`/orders/${id}`);
    return response.data.data;
  },

  create: async (data: CreateOrderDto): Promise<Order> => {
    const response = await api.post<Order>('/orders', data);
    return response.data;
  },
};
