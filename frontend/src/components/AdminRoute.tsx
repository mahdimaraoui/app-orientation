import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

interface AdminRouteProps {
  children: React.ReactNode;
}

const AdminRoute: React.FC<AdminRouteProps> = ({ children }) => {
  const { user, loading, isAdmin } = useAuth();

  if (loading) {
    return <div>Chargement...</div>;
  }

  if (!user || !isAdmin()) {
    return <Navigate to="/login" />;
  }

  return <>{children}</>;
};

export default AdminRoute; 