import React from 'react';
import { useAuth } from '../../contexts/AuthContext';

const AdminDashboard = () => {
  const { user } = useAuth();

  return (
    <div className="dashboard admin-dashboard">
      <div className="dashboard-header">
        <h1>👑 Admin Dashboard</h1>
        <p>Welcome back, {user?.fullname}</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>👥 Total Users</h3>
          <p className="stat-number">156</p>
        </div>
        <div className="stat-card">
          <h3>🏠 Total Rooms</h3>
          <p className="stat-number">42</p>
        </div>
        <div className="stat-card">
          <h3>📅 Total Bookings</h3>
          <p className="stat-number">89</p>
        </div>
        <div className="stat-card">
          <h3>💰 Revenue</h3>
          <p className="stat-number">45,200 DH</p>
        </div>
      </div>

      <div className="admin-actions">
        <h2>Management</h2>
        <div className="action-buttons">
          <button className="btn-primary">👥 Manage Users</button>
          <button className="btn-primary">🏠 Manage Rooms</button>
          <button className="btn-primary">📅 Manage Bookings</button>
          <button className="btn-primary">⚙️ Platform Settings</button>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;