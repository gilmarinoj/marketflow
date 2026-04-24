import api from './api';
import type { Order } from '../types/order.types';
import type { StockMovement } from '../types/order.types';
import type { PaginatedApiResponse } from '../types/auth.types';

export const movementService = {
  getAll: async (): Promise<StockMovement[]> => {
    // Obtenemos las órdenes reales (que representan salidas de stock)
    const response = await api.get<PaginatedApiResponse<Order>>('/orders', {
      params: { limit: 20 }
    });

    const orders = response.data.data;

    // Transformamos las órdenes en movimientos de tipo 'OUT'
    const movements: StockMovement[] = orders.flatMap(order => 
      order.orderDetails.map(detail => ({
        id: detail.id,
        type: 'OUT' as const,
        productName: typeof detail.product === 'object' ? detail.product.name : 'Producto',
        quantity: detail.quantity,
        date: new Date(order.orderDate).toLocaleString(),
        userName: typeof order.employee === 'object' ? order.employee.name : 'Empleado'
      }))
    );

    // Si existiera un endpoint de /purchases, haríamos lo mismo con tipo 'IN' y haríamos un merge.
    // Por ahora, devolvemos los movimientos reales de las ventas.
    return movements.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  },
};
