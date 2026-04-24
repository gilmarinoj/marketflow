import api from './api';
import type { User, ApiResponse, PaginatedApiResponse, CreateUserDto, UpdateUserDto } from '../types/auth.types';

export const userService = {
  getAll: async (page = 1, limit = 50): Promise<PaginatedApiResponse<User>> => {
    const response = await api.get<PaginatedApiResponse<User>>('/users', {
      params: { page, limit },
    });
    return response.data;
  },

  create: async (data: CreateUserDto): Promise<User> => {
    const response = await api.post<ApiResponse<User>>('/users', data);
    return response.data.data;
  },

  update: async (id: string, data: UpdateUserDto): Promise<User> => {
    const response = await api.patch<ApiResponse<User>>(`/users/${id}`, data);
    return response.data.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/users/${id}`);
  },
};
