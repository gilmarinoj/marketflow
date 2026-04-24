export type Status = {
  statusMsg: string;
  statusCode: number;
  error: string | null;
};

export type ApiResponse<T> = {
  status: Status;
  data: T;
};

export type PaginatedApiResponse<T> = {
  status: Status;
  meta: {
    page: number;
    limit: number;
    lastPage: number;
    total: number;
  };
  data: T[];
};

// Cambiamos enum por un objeto literal con 'as const' para compatibilidad total con erasableSyntaxOnly
export const UserRole = {
  ADMIN: 'ADMIN',
  USER: 'USER',
} as const;

export type UserRoleType = (typeof UserRole)[keyof typeof UserRole];

export type User = {
  id: string;
  name: string;
  gender: 'male' | 'female';
  email: string;
  role: UserRoleType;
  photo?: string;
  createdAt: string;
  updatedAt: string;
  isActive: boolean;
};

export type CreateUserDto = {
  name: string;
  gender: 'male' | 'female';
  email: string;
  role: UserRoleType;
  password?: string;
};

export type UpdateUserDto = Partial<CreateUserDto>;

export type AuthResponse = {
  user: User;
  accessToken: string;
  refreshToken: string;
};
