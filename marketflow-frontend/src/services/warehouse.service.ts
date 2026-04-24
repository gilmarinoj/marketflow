import api from './api';
import type { Warehouse, CreateWarehouseDto } from '../types/order.types';
import type { ApiResponse, PaginatedApiResponse } from '../types/auth.types';

export const warehouseService = {
  getAll: async (page = 1, limit = 10): Promise<PaginatedApiResponse<Warehouse>> => {
    const response = await api.get<PaginatedApiResponse<Warehouse>>('/warehouses', {
      params: { page, limit },
    });
    return response.data;
  },

  create: async (data: CreateWarehouseDto): Promise<Warehouse> => {
    const response = await api.post<ApiResponse<Warehouse>>('/warehouses', data);
    return response.data.data;
  },
};
