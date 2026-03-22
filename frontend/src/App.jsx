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
import AppointmentScheduler from './pages/AppointmentScheduler';
import DietPlanner from './pages/DietPlanner';
import FitnessTracker from './pages/FitnessTracker';
// Removed MedicineReminder
// Removed SOSAlert, DoctorConsultation, HealthReports, HealthRiskPrediction, NearbyHospitals, MedicineReminder
import AdminPanel from './pages/AdminPanel';
import Analytics from './pages/Analytics';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import UserProfile from './pages/UserProfile';
import Messages from './pages/Messages';
import Recommendations from './pages/Recommendations';
// import { Alert, Badge, Card, ErrorBoundary, LoadingSpinner } from './components/Common';
// import { AQIChart, ActivityLevelChart, HeartRateChart, RiskLevelDistribution, TemperatureChart } from './components/Charts';
import AIAgentBot from './components/AIAgentBot';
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
        <Route path="/appointment" element={<ProtectedRoute><AppointmentScheduler /></ProtectedRoute>} />
        <Route path="/diet-planner" element={<ProtectedRoute><DietPlanner /></ProtectedRoute>} />
        <Route path="/fitness-tracker" element={<ProtectedRoute><FitnessTracker /></ProtectedRoute>} />
        {/* Removed MedicineReminder */}
        {/* Removed SOS Alert, Consult Doctor, Health Reports, Risk Prediction, Nearby Hospitals */}
        {/* Removed EnvironmentalAlerts and HealthTips routes */}
        <Route path="/admin" element={<AdminRoute><AdminPanel /></AdminRoute>} />
        <Route path="/analytics" element={<ProtectedRoute><Analytics /></ProtectedRoute>} />
        <Route path="/reports" element={<ProtectedRoute><Reports /></ProtectedRoute>} />
        <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
        <Route path="/user-profile" element={<ProtectedRoute><UserProfile /></ProtectedRoute>} />
        <Route path="/messages" element={<ProtectedRoute><Messages /></ProtectedRoute>} />
        <Route path="/recommendations" element={<ProtectedRoute><Recommendations /></ProtectedRoute>} />
        {/* Common route removed */}
        {/* <Route path="/charts" element={<ProtectedRoute><Charts /></ProtectedRoute>} /> */}
        <Route path="/ai-agent-bot" element={<ProtectedRoute><AIAgentBot /></ProtectedRoute>} />
      </Routes>
    </Router>
  );
}

export default App;
