import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Restricts access to admin users only
const AdminRoute = ({ children }) => {
  const { userInfo, isAdmin } = useAuth();
  if (!userInfo) return <Navigate to="/login" replace />;
  if (!isAdmin) return <Navigate to="/" replace />;
  return children;
};

export default AdminRoute;
