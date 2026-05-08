import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';

const ClientDashboard = () => {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="dashboard client-dashboard">
      <div className="dashboard-header">
        <h1>🔍 Find Your Next Home</h1>
        <p>Welcome back, {user?.fullname}</p>
      </div>

      <div className="search-section">
        <input
          type="text"
          placeholder="Search by city, price range..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        <button className="btn-primary">🔎 Search</button>
      </div>

      <div className="my-bookings">
        <h2>📅 My Bookings</h2>
        <div className="bookings-list">
          <div className="booking-card">
            <h4>Room 101 - Casablanca</h4>
            <p>Status: <span className="status-pending">Pending</span></p>
            <p>Price: 2500 DH/month</p>
          </div>
          <div className="booking-card">
            <h4>Room 205 - Rabat</h4>
            <p>Status: <span className="status-confirmed">Confirmed</span></p>
            <p>Price: 1800 DH/month</p>
          </div>
        </div>
      </div>

      <div className="recommendations">
        <h2>⭐ Recommended for You</h2>
        <div className="rooms-grid">
          <div className="room-card">
            <h4>Modern Studio</h4>
            <p>Casablanca - 2500 DH</p>
            <button className="btn-outline">View Details</button>
          </div>
          <div className="room-card">
            <h4>Shared Apartment</h4>
            <p>Rabat - 1800 DH</p>
            <button className="btn-outline">View Details</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientDashboard;