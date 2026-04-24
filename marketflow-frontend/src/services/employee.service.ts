import api from './api';
import type { Employee } from '../types/order.types';
import type { PaginatedApiResponse } from '../types/auth.types';

export const employeeService = {
  getAll: async (page = 1, limit = 50): Promise<PaginatedApiResponse<Employee>> => {
    const response = await api.get<PaginatedApiResponse<Employee>>('/employees', {
      params: { page, limit },
    });
    return response.data;
  },
};
