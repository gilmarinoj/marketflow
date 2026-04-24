import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { stockService } from '../services/stock.service';
import { warehouseService } from '../services/warehouse.service';
import type { CreateWarehouseDto } from '../types/order.types';

export const useStock = (page = 1, limit = 10) => {
  return useQuery({
    queryKey: ['stocks', page, limit],
    queryFn: () => stockService.getAll(page, limit),
  });
};

export const useWarehouses = (page = 1, limit = 10) => {
  return useQuery({
    queryKey: ['warehouses', page, limit],
    queryFn: () => warehouseService.getAll(page, limit),
  });
};

export const useInventoryMutations = () => {
  const queryClient = useQueryClient();

  const createWarehouseMutation = useMutation({
    mutationFn: (data: CreateWarehouseDto) => warehouseService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['warehouses'] });
    },
  });

  return {
    createWarehouse: createWarehouseMutation.mutateAsync,
    isCreatingWarehouse: createWarehouseMutation.isPending,
  };
};
