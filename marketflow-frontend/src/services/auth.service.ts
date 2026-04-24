import api from './api';
import type { AuthResponse } from '../types/auth.types';

export const authService = {
  login: async (email: string, password: string): Promise<AuthResponse> => {
    try {
      const response = await api.post<{ data: AuthResponse }>('/auth/login', {
        email,
        password,
      });
      return response.data.data;
    } catch (error: unknown) {
      console.error('Login error details:', error);
      throw error;
    }
  },

  register: async (data: unknown): Promise<AuthResponse> => {
    const response = await api.post<{ data: AuthResponse }>('/auth/register', data);
    return response.data.data;
  },
};
