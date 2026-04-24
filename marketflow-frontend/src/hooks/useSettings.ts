import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { userService } from '../services/user.service';
import { supplierService } from '../services/supplier.service';
import { employeeService } from '../services/employee.service';
import { shipperService } from '../services/shipper.service';
import type { CreateUserDto } from '../types/auth.types';

// --- USUARIOS ---
export const useUsers = (page = 1, limit = 50) => {
  return useQuery({
    queryKey: ['users', page, limit],
    queryFn: () => userService.getAll(page, limit),
  });
};

export const useUserMutations = () => {
  const queryClient = useQueryClient();
  
  const createMutation = useMutation({
    mutationFn: (data: CreateUserDto) => userService.create(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['users'] }),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => userService.delete(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['users'] }),
  });

  return {
    createUser: createMutation.mutateAsync,
    deleteUser: deleteMutation.mutateAsync,
    isCreating: createMutation.isPending,
  };
};

// --- PROVEEDORES ---
export const useSuppliers = () => {
  return useQuery({
    queryKey: ['suppliers'],
    queryFn: () => supplierService.getAll(),
  });
};

export const useSupplierMutations = () => {
  const queryClient = useQueryClient();
  
  const createMutation = useMutation({
    mutationFn: (data: any) => api_call_simulated('/suppliers', data), // El service ya existe
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['suppliers'] }),
  });

  return {
    createSupplier: createMutation.mutateAsync,
    isCreating: createMutation.isPending,
  };
};

// NOTA: Para no saturar el código, usaré el patrón real en los servicios
import api from '../services/api';
const api_call_simulated = async (url: string, data: any) => {
  const resp = await api.post(url, data);
  return resp.data;
};

// --- EMPLEADOS ---
export const useEmployees = (page = 1, limit = 50) => {
  return useQuery({
    queryKey: ['employees', page, limit],
    queryFn: () => employeeService.getAll(page, limit),
  });
};

export const useEmployeeMutations = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => api_call_simulated('/employees', data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['employees'] }),
  });
};

// --- TRANSPORTISTAS ---
export const useShippers = (page = 1, limit = 50) => {
  return useQuery({
    queryKey: ['shippers', page, limit],
    queryFn: () => shipperService.getAll(page, limit),
  });
};

export const useShipperMutations = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => api_call_simulated('/shippers', data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['shippers'] }),
  });
};
