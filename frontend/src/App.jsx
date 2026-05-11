import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import RoomList from './pages/RoomList';
import RoomForm from './pages/AddRoom';
import RoomDetail from './pages/RoomDetail';
import { AuthProvider } from './context/AuthContext';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProtectedRoute from './components/ProtectedRoute';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Pages publiques */}
          <Route path="/login"    element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Redirection racine → login */}
          <Route path="/" element={<Navigate to="/login" replace />} />

          {/* Pages protégées (nécessitent d'être connecté) */}
          <Route path="/rooms" element={
            <ProtectedRoute><RoomList /></ProtectedRoute>
          } />
          <Route path="/rooms/:id" element={
            <ProtectedRoute><RoomDetail /></ProtectedRoute>
          } />
          <Route path="/add-room" element={
            <ProtectedRoute><RoomForm /></ProtectedRoute>
          } />
          <Route path="/edit-room/:id" element={
            <ProtectedRoute><RoomForm /></ProtectedRoute>
          } />

          {/* Route inconnue → login */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}