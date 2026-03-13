import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: ''
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Send registration data to backend
      const res = await axios.post('http://localhost:5000/api/users', formData);
      sessionStorage.setItem('currentUser', JSON.stringify(res.data));
      navigate('/dashboard');
    } catch (err) {
      let detailedError = 'Registration failed';
      if (err.response && err.response.data) {
        if (err.response.data.error) {
          detailedError = err.response.data.error;
        } else if (typeof err.response.data === 'string') {
          detailedError = err.response.data;
        } else {
          detailedError = JSON.stringify(err.response.data);
        }
      } else if (err.message) {
        detailedError = err.message;
      }
      setError(detailedError);
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center p-4 bg-white">
      <div className="card shadow-sm border-0" style={{width: '100%', maxWidth: '400px'}}>
        <div className="card-body p-4">
          <h2 className="h3 fw-bold mb-4 text-center text-dark">Register</h2>
          {error && (
            <div className="alert alert-danger alert-dismissible fade show" role="alert">
              <strong>Error:</strong> {error}
            </div>
          )}
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label text-dark">Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="form-control"
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label text-dark">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="form-control"
                required
              />
            </div>
            <button
              type="submit"
              className="btn btn-dark w-100"
            >
              Register
            </button>
          </form>
          <p className="text-center mt-4">
            Already have an account?{' '}
            <Link to="/login" className="text-dark text-decoration-none fw-bold">
              Login here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;
