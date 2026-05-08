import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import AdminDashboard from './AdminDashboard';
import OwnerDashboard from './OwnerDashboard';
import ClientDashboard from './ClientDashboard';

const RoleBasedDashboard = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (!user) {
    return <div>Please login</div>;
  }

  switch (user.role) {
    case 'ADMIN':
      return <AdminDashboard />;
    case 'OWNER':
      return <OwnerDashboard />;
    case 'CLIENT':
      return <ClientDashboard />;
    default:
      return <ClientDashboard />;
  }
};

export default RoleBasedDashboard;