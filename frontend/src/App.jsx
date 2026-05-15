import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import RoomList from './pages/RoomList';
import RoomForm from './pages/AddRoom';
import RoomDetail from './pages/RoomDetail';
import { AuthProvider } from './context/AuthContext';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProtectedRoute from './components/ProtectedRoute';
import StudentDashboard from './pages/StudentDashboard';
import StudentProfile from './pages/StudentProfile';
import RequestForm from './pages/RequestForm';
import OwnerProfile from './pages/OwnerProfile';


export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>

          {/* ── PAGE PRINCIPALE : Dashboard étudiant (PUBLIC) ── */}
          <Route path="/" element={<StudentDashboard />} />

          {/* ── AUTH ── */}
          <Route path="/login"    element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* ── ÉTUDIANT CONNECTÉ (role: CLIENT) ── */}
          <Route path="/profile" element={
            <ProtectedRoute requiredRole="CLIENT">
              <StudentProfile />
            </ProtectedRoute>
          } />
          <Route path="/request/:id" element={
            <ProtectedRoute requiredRole="CLIENT">
              <RequestForm />
            </ProtectedRoute>
          } />

          {/* ── OWNER : Gestion des chambres ── */}
          <Route path="/rooms" element={
            <ProtectedRoute requiredRole="OWNER">
              <RoomList />
            </ProtectedRoute>
          } />
          <Route path="/rooms/:id" element={
            <ProtectedRoute requiredRole="OWNER">
              <RoomDetail />
            </ProtectedRoute>
          } />
          <Route path="/add-room" element={
            <ProtectedRoute requiredRole="OWNER">
              <RoomForm />
            </ProtectedRoute>
          } />
          <Route path="/edit-room/:id" element={
            <ProtectedRoute requiredRole="OWNER">
              <RoomForm />
            </ProtectedRoute>
          } />
          <Route path="/owner-profile" element={
            <ProtectedRoute requiredRole="OWNER">
              <OwnerProfile />
            </ProtectedRoute>
          } />

          {/* ── FALLBACK ── */}
          <Route path="*" element={<Navigate to="/" replace />} />

        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
