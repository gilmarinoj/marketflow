import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '../../store/auth.store';
import type { UserRoleType } from '../../types/auth.types';

interface ProtectedRouteProps {
  requiredRole?: UserRoleType;
}

export const ProtectedRoute = ({ requiredRole }: ProtectedRouteProps) => {
  const { isAuthenticated, user } = useAuthStore();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && user?.role !== requiredRole) {
    // Podríamos redirigir a una página de "No autorizado" o al dashboard
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};
