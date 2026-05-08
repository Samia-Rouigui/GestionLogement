import React from 'react';
import { useAuth } from '../contexts/AuthContext';

const ClientDashboard = () => {
  const { user } = useAuth();

  return (
    <div className="dashboard client">
      <h1>🔍 Client Dashboard</h1>
      <p>Welcome, {user?.fullname}</p>

      <div className="client-panel">
        <h3>Search Rooms</h3>
        <input type="text" placeholder="Search by city, price..." />
        <button>🔎 Search</button>

        <h3>My Bookings</h3>
        <div className="bookings">
          <div className="booking">Room 101 - Casablanca - Pending</div>
          <div className="booking">Room 205 - Rabat - Confirmed</div>
        </div>

        <h3>Recommended for you</h3>
        <div className="recommendations">
          <div className="room-card">Modern studio - 2500 DH/month</div>
          <div className="room-card">Shared apartment - 1800 DH/month</div>
        </div>
      </div>
    </div>
  );
};

export default ClientDashboard;