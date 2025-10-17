// src/components/auth/ProtectedRoute.tsx

import { useSelector } from 'react-redux';
import { Navigate, Outlet } from 'react-router-dom';
import { RootState } from '@/store';

const ProtectedRoute = () => {
  const { token } = useSelector((state: RootState) => state.auth);

  // Se o usuário não estiver logado (sem token), redireciona para a página inicial.
  // Caso contrário, renderiza o componente filho (a página protegida).
  return token ? <Outlet /> : <Navigate to="/" replace />;
};

export default ProtectedRoute;