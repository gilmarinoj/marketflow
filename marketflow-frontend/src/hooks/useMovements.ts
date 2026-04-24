import { useQuery } from '@tanstack/react-query';
import { movementService } from '../services/movement.service';

export const useStockMovements = () => {
  return useQuery({
    queryKey: ['stock-movements'],
    queryFn: () => movementService.getAll(),
  });
};
