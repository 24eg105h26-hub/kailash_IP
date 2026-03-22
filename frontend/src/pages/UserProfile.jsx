
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../styles/UserProfile.css';
import AIAgentBot from '../components/AIAgentBot';

export default function UserProfile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({});
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUserProfile();
  }, []);

  const loadUserProfile = async () => {
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
    if (currentUser) {
      try {
        const res = await axios.get(`http://localhost:5000/api/users/${currentUser.id}`);
        const userData = res.data;
        setUser(userData);
        setFormData({
          name: userData.name || '',
          phone: userData.phone || '',
          height: userData.height || '',
          weight: userData.weight || '',
          city: userData.city || ''
        });
      } catch (err) {
        setMessage('Failed to load user profile');
      }
    }
    setLoading(false);
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name || formData.name.trim() === '') {
      newErrors.name = 'Name is required';
    }
    if (!formData.phone || formData.phone.trim() === '') {
      newErrors.phone = 'Phone is required';
    } else if (!/^\d{3}-\d{3}-\d{4}$|^\d{10}$|^\+?[\d\s-()]{10,}$/.test(formData.phone)) {
      newErrors.phone = 'Enter a valid phone number';
    }
    if (!formData.height || isNaN(formData.height) || formData.height <= 0) {
      newErrors.height = 'Enter a valid height';
    }
    if (!formData.weight || isNaN(formData.weight) || formData.weight <= 0) {
      newErrors.weight = 'Enter a valid weight';
    }
    if (!formData.city || formData.city.trim() === '') {
      newErrors.city = 'City is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSave = async () => {
    if (validateForm()) {
      const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
      // Send profile update to backend
      try {
        const res = await axios.put(`http://localhost:5000/api/users/${currentUser.id}`, formData);
        setUser(res.data);
        localStorage.setItem('currentUser', JSON.stringify(res.data));
        setIsEditing(false);
        setMessage('Profile updated successfully');
        setTimeout(() => setMessage(''), 3000);
      } catch (err) {
        setMessage('Failed to update profile');
      }
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    loadUserProfile();
    setErrors({});
  };

  if (loading) {
    return (
      <div className="container-fluid bg-white text-dark min-vh-100 py-5">
        <div className="text-center">
          <div className="spinner-border text-dark" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid bg-white text-dark min-vh-100 py-5">
      <div className="container">
        <button
          className="btn btn-outline-dark mb-4"
          onClick={() => navigate(-1)}
        >
          Back
        </button>

        <div className="row">
          <div className="col-lg-8 mx-auto">
            <div className="card border-0 shadow-sm bg-white">
              <div className="card-header bg-white border-0">
                <h2 className="mb-0 text-dark">User Profile</h2>
              </div>

              <div className="card-body">
                {message && (
                  <div className="alert alert-success alert-dismissible fade show" role="alert">
                    {message}
                    <button
                      type="button"
                      className="btn-close btn-close-white"
                      onClick={() => setMessage('')}
                    />
                  </div>
                )}

                {user && !isEditing && (
                  <div className="profile-view">
                    {/* ...existing code... */}
                    <div className="d-flex gap-2">
                      <button
                        className="btn btn-dark btn-lg flex-grow-1"
                        onClick={() => setIsEditing(true)}
                      >
                        Edit Profile
                      </button>
                    </div>
                  </div>
                )}

                {isEditing && (
                  <div className="profile-edit">
                    {/* ...existing code... */}
                  </div>
                )}
              </div>
            </div>
            {/* AI Agent Bot Section */}
            <div className="mt-4">
              <AIAgentBot user={user} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
