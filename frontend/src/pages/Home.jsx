import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="min-vh-100 d-flex flex-column align-items-center justify-content-center bg-white p-4">
      <div className="text-center">
        <h1 className="display-4 fw-bold mb-3 text-dark">AI Urban Health Monitoring</h1>
        <p className="lead text-muted mb-4">Monitor your health easily. Login or register to get started.</p>
        <div className="d-flex gap-3 justify-content-center">
          <Link to="/login" className="btn btn-dark px-4">Login</Link>
          <Link to="/register" className="btn btn-outline-dark px-4">Register</Link>
        </div>
      </div>
    </div>
  );
}
