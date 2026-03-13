import React, { useState, useEffect } from 'react';
import { mockStorage } from '../utils/storage';
  // --- AI Health Risk Prediction ---
  const predictRisk = (hr, temp, aqi) => {
    let score = 0;
    if (hr < 60 || hr > 100) score += 1;
    if (hr < 50 || hr > 120) score += 2;
    if (temp < 36.1 || temp > 37.5) score += 1;
    if (temp < 35 || temp > 39) score += 2;
    if (aqi > 100) score += 1;
    if (aqi > 200) score += 2;
    if (score >= 5) return 'Critical';
    if (score >= 3) return 'High';
    if (score >= 1) return 'Medium';
    return 'Low';
  };

  // --- Anomaly Detection ---
  const isAnomaly = (data) => {
    return (
      data.heartRate < 40 || data.heartRate > 130 ||
      data.bodyTemperature < 35 || data.bodyTemperature > 39.5 ||
      data.aqi > 250
    );
  };

  // --- Auto-generate Alerts for Risky Data ---
  useEffect(() => {
    if (!allData.length) return;
    const last = allData[allData.length - 1];
    const risk = predictRisk(last.heartRate, last.bodyTemperature, last.aqi);
    if (risk === 'Critical' || risk === 'High') {
      // Only add if not already present for this timestamp
      const existing = (mockStorage.getAlerts(user.id) || []).find(a => a.timestamp === last.timestamp);
      if (!existing) {
        mockStorage.addAlert({
          userId: user.id,
          alertType: 'ai_health_risk',
          severity: risk.toLowerCase(),
          message: `AI detected ${risk} health risk in your recent data.`,
          createdAt: last.timestamp,
          timestamp: last.timestamp
        });
      }
    }
  }, [allData]);

function Analytics() {
  const user = JSON.parse(sessionStorage.getItem('currentUser') || 'null');
  const [stats, setStats] = useState(null);
  const [allData, setAllData] = useState([]);
  const [timeRange, setTimeRange] = useState(7);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAnalytics();
  }, [timeRange]);

  const loadAnalytics = () => {
    const userStats = mockStorage.getStats(user.id);
    setStats(userStats);
    
    const userData = mockStorage.getUserHealthData(user.id);
    const filtered = userData.slice(-timeRange * 10);
    setAllData(filtered);
    setLoading(false);
  };

  const calculateTrend = (values) => {
    if (values.length < 2) return 'stable';
    const recent = values.slice(-5).reduce((a, b) => a + b, 0) / 5;
    const older = values.slice(-10, -5).reduce((a, b) => a + b, 0) / 5;
    const diff = recent - older;
    if (diff > 5) return 'increasing';
    if (diff < -5) return 'decreasing';
    return 'stable';
  };

  const heartRates = allData.map(d => d.heartRate);
  const temperatures = allData.map(d => d.bodyTemperature);
  const aqis = allData.map(d => d.aqi);

  const heartRateTrend = calculateTrend(heartRates);
  const tempTrend = calculateTrend(temperatures);
  const aqiTrend = calculateTrend(aqis);

  const getTrendIcon = (trend) => {
    switch(trend) {
      case 'increasing': return '↗️';
      case 'decreasing': return '↘️';
      default: return '→';
    }
  };

  const getTrendColor = (metric, trend) => {
    if (metric === 'heartRate') {
      return trend === 'decreasing' ? 'success' : trend === 'increasing' ? 'warning' : 'info';
    }
    if (metric === 'temperature') {
      return trend === 'stable' ? 'success' : trend === 'increasing' ? 'warning' : 'info';
    }
    return trend === 'decreasing' ? 'success' : 'warning';
  };

  if (loading) {
    return (
      <div className="min-vh-100 bg-white p-4">
        <div className="text-center text-dark">
          <p>Loading analytics...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-vh-100 bg-white p-4">
      <div className="container">
        <h1 className="display-4 fw-bold mb-4 text-dark">Health Analytics</h1>

        {/* Time Range Selection */}
        <div className="mb-4 d-flex gap-2 flex-wrap">
          {[7, 14, 30, 90].map(days => (
            <button
              key={days}
              onClick={() => setTimeRange(days)}
              className={`btn ${timeRange === days ? 'btn-dark' : 'btn-outline-dark'}`}
            >
              Last {days} days
            </button>
          ))}
        </div>

        {/* Health Risk Prediction */}
        <div className="mb-4">
          <div className="card border-0 shadow-sm bg-white">
            <div className="card-body">
              <h5 className="card-title text-dark mb-3">AI Health Risk Prediction</h5>
              {allData.length > 0 ? (
                (() => {
                  const last = allData[allData.length - 1];
                  const risk = predictRisk(last.heartRate, last.bodyTemperature, last.aqi);
                  return (
                    <div>
                      <span className={`badge bg-${risk === 'Critical' ? 'danger' : risk === 'High' ? 'warning' : risk === 'Medium' ? 'info' : 'success'} text-dark fs-5 px-3 py-2`}>{risk} Risk</span>
                      <span className="ms-3 text-muted">(Based on your latest data)</span>
                    </div>
                  );
                })()
              ) : (
                <span className="text-muted">No recent data to analyze.</span>
              )}
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="row g-3 mb-4">
          <div className="col-lg-4 col-md-6">
            <div className={`card border-0 shadow-sm bg-white border-${getTrendColor('heartRate', heartRateTrend)}`}> 
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div>
                    <p className="text-muted small mb-1">Average Heart Rate</p>
                    <h3 className="text-dark fw-bold mb-0">{stats?.avgHeartRate || 0} bpm</h3>
                  </div>
                  <span className="h4">{getTrendIcon(heartRateTrend)}</span>
                </div>
                <div className="small">
                  <p className="text-muted mb-1">Trend: <span className={`text-${getTrendColor('heartRate', heartRateTrend)}`}>{heartRateTrend}</span></p>
                  <p className="mb-0 text-dark">Min: {Math.min(...heartRates) || 0} | Max: {Math.max(...heartRates) || 0}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-4 col-md-6">
            <div className={`card border-0 shadow-sm bg-white border-${getTrendColor('temperature', tempTrend)}`}> 
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div>
                    <p className="text-muted small mb-1">Average Temperature</p>
                    <h3 className="text-dark fw-bold mb-0">{stats?.avgTemperature || 0}°C</h3>
                  </div>
                  <span className="h4">{getTrendIcon(tempTrend)}</span>
                </div>
                <div className="small">
                  <p className="text-muted mb-1">Trend: <span className={`text-${getTrendColor('temperature', tempTrend)}`}>{tempTrend}</span></p>
                  <p className="mb-0 text-dark">Min: {Math.min(...temperatures) || 0}°C | Max: {Math.max(...temperatures) || 0}°C</p>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-4 col-md-6">
            <div className={`card border-0 shadow-sm bg-white border-${getTrendColor('aqi', aqiTrend)}`}> 
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div>
                    <p className="text-muted small mb-1">Average Air Quality Index</p>
                    <h3 className="text-dark fw-bold mb-0">{stats?.avgAqi || 0}</h3>
                  </div>
                  <span className="h4">{getTrendIcon(aqiTrend)}</span>
                </div>
                <div className="small">
                  <p className="text-muted mb-1">Trend: <span className={`text-${getTrendColor('aqi', aqiTrend)}`}>{aqiTrend}</span></p>
                  <p className="mb-0 text-dark">Min: {Math.min(...aqis) || 0} | Max: {Math.max(...aqis) || 0}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Anomaly Detection */}
        <div className="mb-4">
          <div className="card border-0 shadow-sm bg-white">
            <div className="card-body">
              <h5 className="card-title text-dark mb-3">Anomaly Detection</h5>
              {allData.length > 0 ? (
                <ul className="mb-0">
                  {allData.slice(-10).reverse().map((data, idx) => (
                    isAnomaly(data) ? (
                      <li key={idx} className="text-danger fw-bold">
                        Anomaly detected on {new Date(data.timestamp).toLocaleString()}: 
                        HR: {data.heartRate}, Temp: {data.bodyTemperature}°C, AQI: {data.aqi}
                      </li>
                    ) : null
                  ))}
                  {allData.slice(-10).every(d => !isAnomaly(d)) && (
                    <li className="text-success">No anomalies detected in your recent data.</li>
                  )}
                </ul>
              ) : (
                <span className="text-muted">No recent data to analyze.</span>
              )}
            </div>
          </div>
        </div>

        {/* Detailed Chart Data */}
        <div className="card border-0 shadow-sm bg-white">
          <div className="card-body">
            <h5 className="card-title text-dark mb-4">Recent Measurements ({allData.length})</h5>
            <div className="table-responsive">
              <table className="table table-hover">
                <thead>
                  <tr className="table-secondary">
                    <th>Date & Time</th>
                    <th>Heart Rate</th>
                    <th>Temperature</th>
                    <th>AQI</th>
                    <th>Activity</th>
                  </tr>
                </thead>
                <tbody>
                  {allData.slice().reverse().map((data, idx) => (
                    <tr key={idx}>
                      <td className="small">{new Date(data.timestamp).toLocaleString()}</td>
                      <td>{data.heartRate} bpm</td>
                      <td>{data.bodyTemperature}°C</td>
                      <td>{data.aqi}</td>
                      <td className="text-capitalize">{data.activityLevel}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Analytics;
