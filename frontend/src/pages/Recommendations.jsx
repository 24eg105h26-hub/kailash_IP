import React, { useState, useEffect } from 'react';
import { mockStorage } from '../utils/storage';

function Recommendations() {
  const user = JSON.parse(sessionStorage.getItem('currentUser') || 'null');
  const [recommendations, setRecommendations] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRecommendations();
  }, []);

  const loadRecommendations = () => {
    const userStats = mockStorage.getStats(user.id);
    setStats(userStats);
    
    const userRecs = mockStorage.getRecommendations(user.id);
    setRecommendations(userRecs);
    setLoading(false);
  };

  const generateNewRecommendations = () => {
    const newRecs = generateAIRecommendations(stats);
    const storedRecs = JSON.parse(localStorage.getItem('recommendations') || '[]');
    storedRecs.push(...newRecs);
    localStorage.setItem('recommendations', JSON.stringify(storedRecs));
    setRecommendations([...recommendations, ...newRecs]);
    alert('New recommendations generated!');
  };

  const generateAIRecommendations = (stats) => {
    const recs = [];
    
    if (stats.avgHeartRate > 100) {
      recs.push({
        id: 'rec-' + Date.now() + Math.random(),
        userId: user.id,
        title: 'Heart Rate Management',
        description: 'Your average heart rate is elevated. Try deep breathing exercises and reduce caffeine intake.',
        category: 'Cardio',
        priority: 'high',
        createdAt: new Date().toISOString(),
        tips: ['Do 10 minutes of meditation daily', 'Reduce coffee intake', 'Exercise regularly']
      });
    }

    if (stats.avgTemperature > 37.5) {
      recs.push({
        id: 'rec-' + Date.now() + Math.random(),
        userId: user.id,
        title: 'Body Temperature Alert',
        description: 'Your body temperature is higher than normal. Stay hydrated and consult a doctor if it persists.',
        category: 'Temperature',
        priority: 'high',
        createdAt: new Date().toISOString(),
        tips: ['Drink more water', 'Rest in cool environment', 'Monitor temperature daily']
      });
    }

    if (stats.avgAqi > 100) {
      recs.push({
        id: 'rec-' + Date.now() + Math.random(),
        userId: user.id,
        title: 'Air Quality Improvement',
        description: 'Air quality index is poor. Use air purifiers and limit outdoor activities.',
        category: 'Environment',
        priority: 'medium',
        createdAt: new Date().toISOString(),
        tips: ['Use air purifier', 'Wear N95 mask outdoors', 'Keep windows closed']
      });
    }

    if (recs.length === 0) {
      recs.push({
        id: 'rec-' + Date.now(),
        userId: user.id,
        title: 'Keep Up the Good Health',
        description: 'Your health metrics are looking great! Continue with your current habits.',
        category: 'General',
        priority: 'low',
        createdAt: new Date().toISOString(),
        tips: ['Maintain regular exercise', 'Eat balanced diet', 'Get 7-8 hours of sleep']
      });
    }

    return recs;
  };

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'high': return 'danger';
      case 'medium': return 'warning';
      default: return 'info';
    }
  };

  if (loading) {
    return (
      <div className="min-vh-100 bg-dark p-4" style={{backgroundImage: 'linear-gradient(135deg, #0a1929 0%, #1a2332 100%)'}}>
        <div className="text-center text-light">
          <p>Loading recommendations...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-vh-100 bg-dark p-4" style={{backgroundImage: 'linear-gradient(135deg, #0a1929 0%, #1a2332 100%)'}}>
      <div className="container">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="display-4 fw-bold text-light mb-0">AI Health Recommendations</h1>
          <button
            onClick={generateNewRecommendations}
            className="btn btn-success"
          >
            Generate New
          </button>
        </div>

        {/* Current Stats */}
        {stats && (
          <div className="row g-3 mb-4">
            <div className="col-md-4">
              <div className="card bg-secondary border-info">
                <div className="card-body text-center">
                  <p className="text-muted small mb-2">Avg Heart Rate</p>
                  <p className="h3 fw-bold text-info">{stats.avgHeartRate || 0} bpm</p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card bg-secondary border-info">
                <div className="card-body text-center">
                  <p className="text-muted small mb-2">Avg Temperature</p>
                  <p className="h3 fw-bold text-info">{stats.avgTemperature || 0}°C</p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card bg-secondary border-info">
                <div className="card-body text-center">
                  <p className="text-muted small mb-2">Avg AQI</p>
                  <p className="h3 fw-bold text-info">{stats.avgAqi || 0}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Recommendations */}
        {recommendations.length > 0 ? (
          <div className="row g-3">
            {recommendations.map(rec => (
              <div key={rec.id} className="col-lg-6">
                <div className={`card bg-secondary border-${getPriorityColor(rec.priority)}`}>
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-start mb-3">
                      <h5 className="card-title text-light mb-0">{rec.title}</h5>
                      <span className={`badge bg-${getPriorityColor(rec.priority)}`}>
                        {rec.priority.toUpperCase()}
                      </span>
                    </div>
                    <p className="card-text text-light mb-3">{rec.description}</p>
                    <div className="mb-3">
                      <p className="small text-muted mb-2"><strong>Category:</strong> {rec.category}</p>
                      <div>
                        <p className="small text-muted mb-1"><strong>Tips:</strong></p>
                        <ul className="list-unstyled small">
                          {rec.tips && rec.tips.map((tip, idx) => (
                            <li key={idx} className="text-light">
                              <i className="bi bi-check-circle text-success me-2"></i>{tip}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <p className="small text-muted mb-0">
                      {new Date(rec.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="card bg-secondary border-info text-center py-5">
            <div className="card-body">
              <p className="text-light mb-2">No recommendations yet</p>
              <p className="text-muted small">Click "Generate New" to get personalized AI recommendations</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Recommendations;
