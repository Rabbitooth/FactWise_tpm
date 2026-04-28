import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Navigation from './components/Navigation';
import Login from './pages/Login';
import NurseDashboard from './pages/NurseDashboard';
import DoctorDashboard from './pages/DoctorDashboard';
import AdminDashboard from './pages/AdminDashboard';

const AppContent = () => {
  const { userRole } = useAuth();
  
  if (!userRole) {
    return <Login />;
  }

  return (
    <div className="app-container">
      <Navigation />
      <main className="main-content animate-fade-in">
        <Routes>
          {userRole === 'nurse' && <Route path="/" element={<NurseDashboard />} />}
          {userRole === 'doctor' && <Route path="/" element={<DoctorDashboard />} />}
          {userRole === 'admin' && <Route path="/" element={<AdminDashboard />} />}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
