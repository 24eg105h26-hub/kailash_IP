
// API Key for Health Alerts integrations
const ALERTS_API_KEY = 'gsk_NOUPRbaManKbgRP8fUYnWGdyb3FY8fuejqSRFndfUwgu1dlD4ywqADD';

import React, { useState, useEffect } from 'react';
import { mockStorage } from '../utils/storage-new';

function HealthAlerts() {
  const user = JSON.parse(sessionStorage.getItem('currentUser') || 'null');
  const [alerts, setAlerts] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load alerts from localStorage (frontend only)
    const allAlerts = mockStorage.getAlerts(user.id);
    setAlerts(allAlerts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
    setLoading(false);
    // eslint-disable-next-line
  }, []);

  const getAlertColor = (severity) => {
    switch(severity) {
      case 'critical': return 'danger';
      case 'high': return 'warning';
      case 'medium': return 'info';
      default: return 'secondary';
    }
  };

  const getSeverityIcon = (severity) => {
    switch(severity) {
      case 'critical': return '⚠️';
      case 'high': return '⚡';
      case 'medium': return 'i';
      default: return '✓';
    }
  };

  const filteredAlerts = filter === 'all' 
    ? alerts 
    : alerts.filter(a => a.severity === filter);

  const dismissAlert = (alertId) => {
    setAlerts(alerts.filter(a => a.id !== alertId));
    localStorage.setItem('dismissedAlerts', JSON.stringify([
      ...JSON.parse(localStorage.getItem('dismissedAlerts') || '[]'),
      alertId
    ]));
  };

  if (loading) {
    return (
      <div className="min-vh-100 bg-dark p-4" style={{backgroundImage: 'linear-gradient(135deg, #0a1929 0%, #1a2332 100%)'}}>
        <div className="text-center text-light">
          <p>Loading alerts...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-vh-100 bg-white p-4">
      <div className="container">
        <h1 className="display-4 fw-bold mb-4 text-dark">Health Alerts</h1>

        {/* Filter Buttons */}
        <div className="mb-4 d-flex gap-2 flex-wrap">
          <button
            onClick={() => setFilter('all')}
            className={`btn ${filter === 'all' ? 'btn-dark' : 'btn-outline-dark'}`}
          >
            All Alerts
          </button>
          <button
            onClick={() => setFilter('critical')}
            className={`btn ${filter === 'critical' ? 'btn-danger' : 'btn-outline-danger'}`}
          >
            Critical
          </button>
          <button
            onClick={() => setFilter('high')}
            className={`btn ${filter === 'high' ? 'btn-warning' : 'btn-outline-warning'}`}
          >
            High
          </button>
          <button
            onClick={() => setFilter('medium')}
            className={`btn ${filter === 'medium' ? 'btn-info' : 'btn-outline-info'}`}
          >
            Medium
          </button>
        </div>

        {/* Alerts List */}
        {filteredAlerts.length > 0 ? (
          <div className="row g-3">
            {filteredAlerts.map(alert => (
              <div key={alert.id} className="col-lg-6">
                <div className="alert alert-dismissible fade show bg-light text-dark" style={{ background: '#f8f9fa', color: '#222', border: '1px solid #e0e0e0' }}>
                  <div className="d-flex justify-content-between align-items-start">
                    <div>
                      <h5 className="alert-heading mb-2">
                        <span className="me-2">{getSeverityIcon(alert.severity)}</span>
                        {alert.message}
                      </h5>
                      <p className="mb-2 small">
                        <strong>Type:</strong> {alert.type || 'Health Alert'}
                      </p>
                      <p className="mb-2 small">
                        <strong>Severity:</strong> <span className="text-uppercase fw-bold">{alert.severity}</span>
                      </p>
                      <p className="mb-0 small text-muted">
                        {new Date(alert.createdAt).toLocaleString()}
                      </p>
                    </div>
                    <button
                      onClick={() => dismissAlert(alert.id)}
                      type="button"
                      className="btn-close"
                    ></button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="card bg-light border-0 text-center py-5">
            <div className="card-body">
              <p className="text-dark mb-2">No alerts found</p>
              <p className="text-muted small">Keep monitoring your health to get alerts</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default HealthAlerts;
