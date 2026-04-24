export type Category = {
  id: string;
  name: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
  isActive: boolean;
};

export type Supplier = {
  id: string;
  name: string;
  contact: string;
  email?: string;
  address: string;
  createdAt: string;
  updatedAt: string;
  isActive: boolean;
};

export type Product = {
  id: string;
  name: string;
  description?: string;
  price: number;
  unit: number;
  category: Category; // Siempre poblado en las respuestas de listado
  supplier: Supplier; // Siempre poblado en las respuestas de listado
  createdAt: string;
  updatedAt: string;
  isActive: boolean;
};

export type CreateProductDto = {
  name: string;
  description?: string;
  price: number;
  unit: number;
  category: string; // ID para creación
  supplier: string; // ID para creación
};

export type UpdateProductDto = Partial<CreateProductDto>;
