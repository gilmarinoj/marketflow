import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { customerService } from '../services/customer.service';
import type { Customer } from '../types/order.types';

export const useCustomers = (page = 1, limit = 12) => {
  return useQuery({
    queryKey: ['customers', page, limit],
    queryFn: () => customerService.getAll(page, limit),
  });
};

export const useCustomerMutations = () => {
  const queryClient = useQueryClient();

  const createCustomerMutation = useMutation({
    mutationFn: (data: Partial<Customer>) => customerService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['customers'] });
    },
  });

  return {
    createCustomer: createCustomerMutation.mutateAsync,
    isCreating: createCustomerMutation.isPending,
  };
};
