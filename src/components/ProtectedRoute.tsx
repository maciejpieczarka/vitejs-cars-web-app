import { Navigate, Outlet } from 'react-router';
import { useAuthStore } from '../store/useAuthStore';

const ProtectedRoute = () => {
  const user = useAuthStore(state => state.user);

  if (!user) {
    <Navigate to="/login" replace />;
  }
  return <Outlet />;
};

export default ProtectedRoute;
