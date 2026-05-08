import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/login');
  };

  // Icônes selon le rôle
  const getRoleIcon = () => {
    switch(user?.role) {
      case 'ADMIN': return '👑';
      case 'OWNER': return '🏠';
      case 'CLIENT': return '🔍';
      default: return '👤';
    }
  };

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <h2>🏠 KotibiHousing</h2>
      </div>

      <div className="nav-menu">
        <span className="nav-item">
          {getRoleIcon()} {user?.fullname} ({user?.role})
        </span>
        <button onClick={handleLogout} className="logout-btn">
          🚪 Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;