import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../styles/FitnessTracker.css';

export default function FitnessTracker() {
  const navigate = useNavigate();
  const [fitnessRecords, setFitnessRecords] = useState([]);
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({
    type: '',
    duration: '',
    calories: '',
    intensity: 'moderate',
    notes: ''
  });
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [currentUser, setCurrentUser] = useState(null);
  const [stats, setStats] = useState({
    totalWorkouts: 0,
    totalCalories: 0,
    totalDuration: 0,
    avgCaloriesPerWorkout: 0
  });

  const workoutTypes = [
    'Running',
    'Walking',
    'Cycling',
    'Swimming',
    'Weightlifting',
    'Yoga',
    'Pilates',
    'Boxing',
    'Cardio',
    'Sports',
    'Dancing',
    'Stretching'
  ];

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('currentUser') || 'null');
    if (user) {
      setCurrentUser(user);
      loadFitnessData(user.id);
    }
  }, []);

  const loadFitnessData = async (userId) => {
    try {
      const res = await axios.get(`http://localhost:5000/api/fitness-data?userId=${userId}`);
      setFitnessRecords(res.data);
      calculateStats(res.data);
    } catch (err) {
      setMessage('Failed to load fitness data');
    }
  };

  const calculateStats = (records) => {
    if (records.length === 0) {
      setStats({
        totalWorkouts: 0,
        totalCalories: 0,
        totalDuration: 0,
        avgCaloriesPerWorkout: 0
      });
      return;
    }

    const totalWorkouts = records.length;
    const totalCalories = records.reduce((sum, r) => sum + (parseInt(r.calories) || 0), 0);
    const totalDuration = records.reduce((sum, r) => sum + (parseInt(r.duration) || 0), 0);
    const avgCaloriesPerWorkout = Math.round(totalCalories / totalWorkouts);

    setStats({
      totalWorkouts,
      totalCalories,
      totalDuration,
      avgCaloriesPerWorkout
    });
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.type) {
      newErrors.type = 'Workout type is required';
    }
    if (!formData.duration || isNaN(formData.duration) || formData.duration <= 0) {
      newErrors.duration = 'Duration must be a positive number';
    }
    if (!formData.calories || isNaN(formData.calories) || formData.calories < 0) {
      newErrors.calories = 'Calories must be a valid number';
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

  const handleAddWorkout = async () => {
    if (validateForm()) {
      try {
        const newRecord = {
          userId: currentUser.id,
          type: formData.type,
          duration: parseInt(formData.duration),
          calories: parseInt(formData.calories),
          intensity: formData.intensity,
          notes: formData.notes || ''
        };
        await axios.post('http://localhost:5000/api/fitness-data', newRecord);
        loadFitnessData(currentUser.id);
        setFormData({
          type: '',
          duration: '',
          calories: '',
          intensity: 'moderate',
          notes: ''
        });
        setIsAdding(false);
        setMessage('Workout logged successfully');
        setTimeout(() => setMessage(''), 3000);
      } catch (err) {
        setMessage('Failed to log workout');
      }
    }
  };

  const handleDeleteWorkout = (recordId) => {
    if (window.confirm('Are you sure you want to delete this workout record?')) {
      const updatedRecords = fitnessRecords.filter(r => r.id !== recordId);
      setFitnessRecords(updatedRecords);
      calculateStats(updatedRecords);
      setMessage('Workout deleted');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getIntensityBadge = (intensity) => {
    const colors = {
      low: 'success',
      moderate: 'info',
      high: 'warning',
      intense: 'danger'
    };
    return colors[intensity] || 'secondary';
  };

  return (
    <div className="min-vh-100 bg-white p-4">
      <div className="container-fluid">
        <button
          className="btn btn-outline-secondary mb-4"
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

        <div className="row mb-4">
          <div className="col-md-3 mb-3">
            <div className="card border-0 shadow-sm">
              <div className="card-body text-center">
                <h6 className="text-secondary fw-bold">Total Workouts</h6>
                <h2 className="text-dark">{stats.totalWorkouts}</h2>
              </div>
            </div>
          </div>
          <div className="col-md-3 mb-3">
            <div className="card border-0 shadow-sm">
              <div className="card-body text-center">
                <h6 className="text-secondary fw-bold">Total Calories</h6>
                <h2 className="text-dark">{stats.totalCalories}</h2>
              </div>
            </div>
          </div>
          <div className="col-md-3 mb-3">
            <div className="card border-0 shadow-sm">
              <div className="card-body text-center">
                <h6 className="text-secondary fw-bold">Total Duration</h6>
                <h2 className="text-dark">{stats.totalDuration} min</h2>
              </div>
            </div>
          </div>
          <div className="col-md-3 mb-3">
            <div className="card border-0 shadow-sm">
              <div className="card-body text-center">
                <h6 className="text-secondary fw-bold">Avg Calories/Workout</h6>
                <h2 className="text-dark">{stats.avgCaloriesPerWorkout}</h2>
              </div>
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-lg-4 mb-4">
            <div className="card border-0 shadow-sm">
              <div className="card-header bg-white border-bottom">
                <h4 className="mb-0 text-dark">Log Workout</h4>
              </div>
              <div className="card-body">
                {!isAdding ? (
                  <button
                    className="btn btn-light btn-lg w-100 border"
                    onClick={() => setIsAdding(true)}
                  >
                    New Workout
                  </button>
                ) : (
                  <form>
                    <div className="mb-3">
                      <label className="form-label text-info fw-bold">Workout Type</label>
                      <select
                        className={`form-select bg-white text-dark border-secondary ${errors.type ? 'is-invalid' : ''}`}
                        name="type"
                        value={formData.type}
                        onChange={handleChange}
                      >
                        <option value="">-- Select type --</option>
                        {workoutTypes.map(type => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                      {errors.type && <div className="invalid-feedback d-block">{errors.type}</div>}
                    </div>

                    <div className="mb-3">
                      <label className="form-label text-info fw-bold">Duration (minutes)</label>
                      <input
                        type="number"
                        className={`form-control bg-white text-dark border-secondary ${errors.duration ? 'is-invalid' : ''}`}
                        name="duration"
                        value={formData.duration}
                        onChange={handleChange}
                        placeholder="e.g., 30"
                      />
                      {errors.duration && <div className="invalid-feedback d-block">{errors.duration}</div>}
                    </div>

                    <div className="mb-3">
                      <label className="form-label text-info fw-bold">Calories Burned</label>
                      <input
                        type="number"
                        className={`form-control bg-white text-dark border-secondary ${errors.calories ? 'is-invalid' : ''}`}
                        name="calories"
                        value={formData.calories}
                        onChange={handleChange}
                        placeholder="e.g., 250"
                      />
                      {errors.calories && <div className="invalid-feedback d-block">{errors.calories}</div>}
                    </div>

                    <div className="mb-3">
                      <label className="form-label text-info fw-bold">Intensity Level</label>
                      <select
                        className="form-select bg-white text-dark border-secondary"
                        name="intensity"
                        value={formData.intensity}
                        onChange={handleChange}
                      >
                        <option value="low">Low</option>
                        <option value="moderate">Moderate</option>
                        <option value="high">High</option>
                        <option value="intense">Intense</option>
                      </select>
                    </div>

                    <div className="mb-3">
                      <label className="form-label text-info fw-bold">Notes</label>
                      <textarea
                        className="form-control bg-white text-dark border-secondary"
                        name="notes"
                        value={formData.notes}
                        onChange={handleChange}
                        rows="2"
                        placeholder="How did you feel? Any observations?"
                      />
                    </div>

                    <div className="d-flex gap-2">
                      <button
                        type="button"
                        className="btn btn-success flex-grow-1"
                        onClick={handleAddWorkout}
                      >
                        Save
                      </button>
                      <button
                        type="button"
                        className="btn btn-secondary flex-grow-1"
                        onClick={() => {
                          setIsAdding(false);
                          setFormData({
                            type: '',
                            duration: '',
                            calories: '',
                            intensity: 'moderate',
                            notes: ''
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
            <div className="card border-0 shadow-sm">
              <div className="card-header bg-white border-bottom">
                <h4 className="mb-0 text-dark">Workout History</h4>
              </div>
              <div className="card-body">
                {fitnessRecords.length > 0 ? (
                  <div className="table-responsive">
                    <table className="table table-dark table-hover">
                      <thead className="table-info">
                        <tr>
                          <th>Date & Time</th>
                          <th>Type</th>
                          <th>Duration</th>
                          <th>Calories</th>
                          <th>Intensity</th>
                          <th>Notes</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {fitnessRecords.map(record => (
                          <tr key={record.id}>
                            <td>{formatDate(record.date)}</td>
                            <td className="fw-bold">{record.type}</td>
                            <td>{record.duration} min</td>
                            <td>{record.calories} kcal</td>
                            <td>
                              <span className={`badge bg-${getIntensityBadge(record.intensity)}`}>
                                {record.intensity.charAt(0).toUpperCase() + record.intensity.slice(1)}
                              </span>
                            </td>
                            <td>{record.notes || '-'}</td>
                            <td>
                              <button
                                className="btn btn-sm btn-danger"
                                onClick={() => handleDeleteWorkout(record.id)}
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="alert" style={{ background: '#f8f9fa', color: '#222', border: '1px solid #e0e0e0' }}>
                    No workouts logged yet. Start tracking your fitness journey today!
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
