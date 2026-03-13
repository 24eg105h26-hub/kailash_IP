import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Feedback from './pages/Feedback';
import HealthAlerts from './pages/HealthAlerts';
import AITutor from './pages/AITutor';
import './App.css';

function ProtectedRoute({ children }) {
  const user = JSON.parse(sessionStorage.getItem('currentUser') || 'null');
  return user ? children : <Navigate to="/login" />;
}

function AdminRoute({ children }) {
  const user = JSON.parse(sessionStorage.getItem('currentUser') || 'null');
  return user && user.role === 'admin' ? children : <Navigate to="/login" />;
}

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/feedback"
          element={
            <ProtectedRoute>
              <Feedback />
            </ProtectedRoute>
          }
        />
        <Route
          path="/alerts"
          element={
            <ProtectedRoute>
              <HealthAlerts />
            </ProtectedRoute>
          }
        />
        <Route
          path="/ai-tutor"
          element={
            <ProtectedRoute>
              <AITutor />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
