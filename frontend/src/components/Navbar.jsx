import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(sessionStorage.getItem('currentUser') || 'null');
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = () => {
    sessionStorage.removeItem('currentUser');
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm border-bottom mb-4">
      <div className="container">
        <Link to="/" className="navbar-brand fw-bold text-dark" style={{letterSpacing: '1px'}}>
          Health Monitor
        </Link>
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link to="/" className="nav-link">Home</Link>
            </li>
            {user ? (
              <>
                <li className="nav-item">
                  <Link to="/dashboard" className="nav-link">Dashboard</Link>
                </li>
                <li className="nav-item">
                  <Link to="/appointment" className="nav-link">Appointments</Link>
                </li>
                <li className="nav-item">
                  <Link to="/diet-planner" className="nav-link">Diet Planner</Link>
                </li>
                <li className="nav-item">
                  <Link to="/fitness-tracker" className="nav-link">Fitness Tracker</Link>
                </li>
                {/* Removed Medicine Reminder, SOS Alert, Consult Doctor, Health Reports, Risk Prediction, Nearby Hospitals */}
                {/* Removed Env. Alerts and Health Tips */}
                <li className="nav-item">
                  <Link to="/alerts" className="nav-link">Alerts</Link>
                </li>
                <li className="nav-item">
                  <Link to="/feedback" className="nav-link">Feedback</Link>
                </li>
                <li className="nav-item">
                  <Link to="/ai-tutor" className="nav-link">AI Tutor</Link>
                </li>
                <li className="nav-item">
                  <button
                    onClick={handleLogout}
                    className="btn btn-danger btn-sm ms-2"
                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <Link to="/login" className="nav-link">Login</Link>
                </li>
                <li className="nav-item">
                  <Link to="/register" className="nav-link">Register</Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
