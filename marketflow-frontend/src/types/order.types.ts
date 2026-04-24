import type { Product } from './product.types';

export type Customer = {
  id: string;
  name: string;
  contact: string;
  address: string;
  city: string;
  postalCode?: number;
  country: string;
  createdAt: string;
  updatedAt: string;
  isActive: boolean;
};

export type Employee = {
  id: string;
  name: string;
  role: string;
};

export type Shipper = {
  id: string;
  name: string;
  phone: string;
};

export type OrderDetail = {
  id: string;
  product: Product; // Poblado en respuestas de detalle/listado
  quantity: number;
};

export type Order = {
  id: string;
  orderDate: string;
  customer: Customer; // Siempre poblado en las respuestas
  employee: Employee;
  shipper: Shipper;
  orderDetails: OrderDetail[];
  createdAt: string;
  updatedAt: string;
  isActive: boolean;
};

export type CreateOrderDto = {
  customer: string; // ID
  employee: string; // ID
  shipper: string; // ID
  orderDetails: {
    product: string; // ID
    quantity: number;
  }[];
};

export type Warehouse = {
  id: string;
  name: string;
  address: string;
  createdAt: string;
  updatedAt: string;
  isActive: boolean;
};

export type CreateWarehouseDto = {
  name: string;
  address: string;
};

export type Stock = {
  id: string;
  quantity: number;
  product: Product; // Siempre poblado en el listado de inventario
  warehouse: Warehouse; // Siempre poblado en el listado de inventario
  createdAt: string;
  updatedAt: string;
  isActive: boolean;
};

export type StockMovement = {
  id: string;
  type: 'IN' | 'OUT';
  productName: string;
  quantity: number;
  date: string;
  userName: string;
};
