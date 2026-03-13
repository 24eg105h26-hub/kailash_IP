import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { mockStorage } from '../utils/storage';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
    const [emailError, setEmailError] = useState('');
    const [passwordError, setPasswordError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
      let valid = true;
      setEmailError('');
      setPasswordError('');
      // Email validation
      if (!email) {
        setEmailError('Email is required');
        valid = false;
      } else if (!/^\S+@\S+\.\S+$/.test(email)) {
        setEmailError('Enter a valid email address');
        valid = false;
      }
      // Password validation
      if (!password) {
        setPasswordError('Password is required');
        valid = false;
      } else if (password.length < 6) {
        setPasswordError('Password must be at least 6 characters');
        valid = false;
      }
      if (!valid) return;
    const user = mockStorage.getUser(email, password);
    if (user) {
      sessionStorage.setItem('currentUser', JSON.stringify(user));
      navigate('/dashboard');
    } else {
      setError('Invalid email or password');
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center p-4 bg-white">
      <div className="card shadow-sm border-0" style={{width: '100%', maxWidth: '400px'}}>
        <div className="card-body p-4">
          <h2 className="h4 fw-bold mb-3 text-center text-dark">Health Monitor</h2>
          <p className="text-center text-muted mb-4">Sign in to your account</p>
          {error && (
            <div className="alert alert-danger alert-dismissible fade show" role="alert">
              {error}
            </div>
          )}
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label text-dark">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="form-control"
                placeholder="Enter your email"
                required
              />
                {emailError && <div className="text-danger small mt-1">{emailError}</div>}
            </div>
            <div className="mb-4">
              <label className="form-label text-dark">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="form-control"
                placeholder="Enter your password"
                required
              />
                {passwordError && <div className="text-danger small mt-1">{passwordError}</div>}
            </div>
            <button
              type="submit"
              className="btn btn-dark w-100 mb-3"
            >
              Login
            </button>
          </form>
          <p className="text-center mt-3">
            Don't have an account?{' '}
            <Link to="/register" className="text-dark text-decoration-none fw-bold">
              Register here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
