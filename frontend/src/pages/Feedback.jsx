import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockStorage } from '../utils/storage-new';
import '../styles/Feedback.css';

export default function Feedback() {
  const navigate = useNavigate();
  const [feedbackList, setFeedbackList] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    category: '',
    rating: 5,
    title: '',
    message: ''
  });
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [currentUser, setCurrentUser] = useState(null);
  const [filterRating, setFilterRating] = useState('all');

  const categories = [
    'Bug Report',
    'Feature Request',
    'User Experience',
    'Performance',
    'Documentation',
    'General Feedback',
    'Medical Accuracy',
    'Other'
  ];

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('currentUser') || 'null');
    if (user) {
      setCurrentUser(user);
      loadFeedback(user.id);
    }
  }, []);

  const loadFeedback = (userId) => {
    const feedback = mockStorage.getFeedback(userId);
    setFeedbackList(feedback);
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.category) {
      newErrors.category = 'Please select a category';
    }
    if (!formData.title || formData.title.trim() === '') {
      newErrors.title = 'Title is required';
    } else if (formData.title.length < 5) {
      newErrors.title = 'Title must be at least 5 characters';
    }
    if (!formData.message || formData.message.trim() === '') {
      newErrors.message = 'Please write your feedback';
    } else if (formData.message.length < 20) {
      newErrors.message = 'Feedback must be at least 20 characters';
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

  const handleSubmitFeedback = () => {
    if (validateForm()) {
      const newFeedback = mockStorage.submitFeedback({
        userId: currentUser.id,
        category: formData.category,
        rating: parseInt(formData.rating),
        title: formData.title,
        message: formData.message
      });

      setFeedbackList(prev => [newFeedback, ...prev]);
      setFormData({
        category: '',
        rating: 5,
        title: '',
        message: ''
      });
      setIsSubmitting(false);
      setMessage('Thank you! Your feedback has been submitted successfully.');
      setTimeout(() => setMessage(''), 4000);
    }
  };

  const getFilteredFeedback = () => {
    if (filterRating === 'all') return feedbackList;
    return feedbackList.filter(f => f.rating === parseInt(filterRating));
  };

  const getRatingStars = (rating) => {
    return Array(5).fill(0).map((_, i) => (
      <span key={i} className={i < rating ? 'text-warning' : 'text-muted'}>
        ★
      </span>
    )).reduce((prev, curr) => [prev, ' ', curr]);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getRatingColor = (rating) => {
    if (rating >= 4) return 'success';
    if (rating === 3) return 'warning';
    return 'danger';
  };

  const filteredFeedback = getFilteredFeedback();

  return (
    <div className="container-fluid bg-white text-dark min-vh-100 py-5">
      <div className="container">
        <button
          className="btn btn-outline-dark mb-4"
          onClick={() => navigate(-1)}
        >
          Back
        </button>

        {message && (
          <div className="alert alert-success alert-dismissible fade show" role="alert">
            {message}
            <button
              type="button"
              className="btn-close"
              onClick={() => setMessage('')}
            />
          </div>
        )}

        <div className="row">
          <div className="col-lg-4 mb-4">
            <div className="card border-0 shadow-sm bg-white">
              <div className="card-header bg-white border-0">
                <h4 className="mb-0 text-dark">Submit Feedback</h4>
              </div>
              <div className="card-body">
                {!isSubmitting ? (
                  <div>
                    <p className="text-dark mb-3">
                      Your feedback helps us improve the health monitoring application. Please share your thoughts, suggestions, or report any issues.
                    </p>
                    <button
                      className="btn btn-dark btn-lg w-100"
                      onClick={() => setIsSubmitting(true)}
                    >
                      Give Feedback
                    </button>
                  </div>
                ) : (
                  <form>
                    <div className="mb-3">
                      <label className="form-label fw-bold">Category</label>
                      <select
                        className={`form-select ${errors.category ? 'is-invalid' : ''}`}
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                      >
                        <option value="">-- Select category --</option>
                        {categories.map(cat => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                      {errors.category && <div className="invalid-feedback d-block">{errors.category}</div>}
                    </div>

                    <div className="mb-3">
                      <label className="form-label fw-bold">Rating</label>
                      <div className="rating-selector d-flex gap-2">
                        {[1, 2, 3, 4, 5].map(rating => (
                          <button
                            key={rating}
                            type="button"
                            className={`btn btn-lg p-2 ${formData.rating === rating ? 'btn-warning' : 'btn-outline-warning'}`}
                            onClick={() => setFormData(prev => ({ ...prev, rating }))}
                          >
                            {rating}
                          </button>
                        ))}
                      </div>
                      <small className="text-muted d-block mt-2">
                        {formData.rating === 1 && 'Very Poor'}
                        {formData.rating === 2 && 'Poor'}
                        {formData.rating === 3 && 'Average'}
                        {formData.rating === 4 && 'Good'}
                        {formData.rating === 5 && 'Excellent'}
                      </small>
                    </div>

                    <div className="mb-3">
                      <label className="form-label fw-bold">Title</label>
                      <input
                        type="text"
                        className={`form-control ${errors.title ? 'is-invalid' : ''}`}
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="Brief title for your feedback"
                        maxLength="100"
                      />
                      <small className="text-muted">{formData.title.length}/100</small>
                      {errors.title && <div className="invalid-feedback d-block">{errors.title}</div>}
                    </div>

                    <div className="mb-3">
                      <label className="form-label fw-bold">Your Feedback</label>
                      <textarea
                        className={`form-control ${errors.message ? 'is-invalid' : ''}`}
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows="5"
                        placeholder="Please provide detailed feedback..."
                        maxLength="1000"
                      />
                      <small className="text-muted">{formData.message.length}/1000</small>
                      {errors.message && <div className="invalid-feedback d-block">{errors.message}</div>}
                    </div>

                    <div className="d-flex gap-2">
                      <button
                        type="button"
                        className="btn btn-success flex-grow-1"
                        onClick={handleSubmitFeedback}
                      >
                        Submit
                      </button>
                      <button
                        type="button"
                        className="btn btn-secondary flex-grow-1"
                        onClick={() => {
                          setIsSubmitting(false);
                          setFormData({
                            category: '',
                            rating: 5,
                            title: '',
                            message: ''
                          });
                          setErrors({});
                        }}
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>

          <div className="col-lg-8">
            <div className="card border-0 shadow-sm bg-white">
              <div className="card-header bg-white border-0">
                <h4 className="mb-0 text-dark">Your Feedback History</h4>
              </div>
              <div className="card-body">
                <div className="mb-3">
                  <label className="form-label fw-bold">Filter by Rating</label>
                  <div className="btn-group w-100" role="group">
                    <button
                      type="button"
                      className={`btn btn-sm ${filterRating === 'all' ? 'btn-dark' : 'btn-outline-dark'}`}
                      onClick={() => setFilterRating('all')}
                    >
                      All
                    </button>
                    {[5, 4, 3, 2, 1].map(rating => (
                      <button
                        key={rating}
                        type="button"
                        className={`btn btn-sm ${filterRating === rating.toString() ? 'btn-dark' : 'btn-outline-dark'}`}
                        onClick={() => setFilterRating(rating.toString())}
                      >
                        {rating}
                      </button>
                    ))}
                  </div>
                </div>

                {filteredFeedback.length > 0 ? (
                  <div className="feedback-list">
                    {filteredFeedback.map(fb => (
                      <div key={fb.id} className="card bg-white border-0 mb-3">
                        <div className="card-body">
                          <div className="d-flex justify-content-between align-items-start mb-2">
                            <div>
                              <h5 className="text-dark mb-1 fw-bold">{fb.title}</h5>
                              <div className="d-flex gap-3 mb-2">
                                <small className="badge bg-secondary">{fb.category}</small>
                                <small className="text-muted">{formatDate(fb.submittedAt)}</small>
                              </div>
                            </div>
                            <div className={`badge bg-${getRatingColor(fb.rating)} text-dark fw-bold`}>
                              {fb.rating}
                            </div>
                          </div>
                          <div className="rating-display mb-3">
                            {getRatingStars(fb.rating)}
                          </div>
                          <p className="text-dark mb-0">{fb.message}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="alert" style={{ background: '#f8f9fa', color: '#222', border: '1px solid #e0e0e0' }}>
                    No feedback submitted yet. Share your thoughts to help us improve!
                  </div>
                )}
              </div>
            </div>

            <div className="card border-0 shadow-sm mt-4 bg-white">
              <div className="card-header bg-white border-0">
                <h5 className="mb-0 text-dark">Guidelines for Better Feedback</h5>
              </div>
              <div className="card-body">
                <div className="row">
                  <div className="col-md-6">
                    <h6 className="text-dark fw-bold mb-2">Do</h6>
                    <ul className="list-unstyled text-dark">
                      <li>Be specific and detailed</li>
                      <li>Include steps to reproduce bugs</li>
                      <li>Suggest improvements clearly</li>
                      <li>Be respectful and constructive</li>
                      <li>Include relevant context</li>
                    </ul>
                  </div>
                  <div className="col-md-6">
                    <h6 className="text-dark fw-bold mb-2">Avoid</h6>
                    <ul className="list-unstyled text-dark">
                      <li>Vague or unclear descriptions</li>
                      <li>Personal attacks or criticism</li>
                      <li>Duplicate feedback</li>
                      <li>Requests for personal support</li>
                      <li>Sensitive personal information</li>
                    </ul>
                  </div>
                </div>
                <div className="alert mt-3 mb-0" style={{ background: '#f8f9fa', color: '#222', border: '1px solid #e0e0e0' }}>
                  <strong>Note:</strong> For urgent medical issues, please consult a healthcare professional immediately rather than using this feedback form.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
