import api from './api';
import type { Product, CreateProductDto, UpdateProductDto } from '../types/product.types';
import type { ApiResponse, PaginatedApiResponse } from '../types/auth.types';

export const productService = {
  getAll: async (page = 1, limit = 10): Promise<PaginatedApiResponse<Product>> => {
    const response = await api.get<PaginatedApiResponse<Product>>(`/products`, {
      params: { page, limit },
    });
    return response.data;
  },

  getById: async (id: string): Promise<Product> => {
    const response = await api.get<ApiResponse<Product>>(`/products/${id}`);
    return response.data.data;
  },

  create: async (data: CreateProductDto): Promise<Product> => {
    const response = await api.post<ApiResponse<Product>>('/products', data);
    return response.data.data;
  },

  update: async (id: string, data: UpdateProductDto): Promise<Product> => {
    const response = await api.patch<ApiResponse<Product>>(`/products/${id}`, data);
    return response.data.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/products/${id}`);
  },
};
