import React, { useState, useEffect } from 'react';
import { mockStorage } from '../utils/storage-new';

function Dashboard() {
  const user = JSON.parse(sessionStorage.getItem('currentUser') || 'null');
  const [healthData, setHealthData] = useState({
    heartRate: '',
    bodyTemperature: '',
    aqi: '',
    activityLevel: 'moderate'
  });
  const [allData, setAllData] = useState([]);
  const [stats, setStats] = useState({});
  const [alerts, setAlerts] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = () => {
    setAllData(mockStorage.getUserHealthData(user.id));
    setAlerts(mockStorage.getAlerts(user.id));
    setStats(mockStorage.getStats(user.id));
  };

  const classifyRisk = (heartRate, temp, aqi) => {
    let score = 0;
    if (heartRate < 60 || heartRate > 100) score += 1;
    if (heartRate < 50 || heartRate > 120) score += 2;
    if (temp < 36.1 || temp > 37.5) score += 1;
    if (temp < 35 || temp > 39) score += 2;
    if (aqi > 100) score += 1;
    if (aqi > 200) score += 2;

    if (score >= 5) return 'critical';
    if (score >= 3) return 'high';
    if (score >= 1) return 'medium';
    return 'low';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const hr = parseFloat(healthData.heartRate);
    const temp = parseFloat(healthData.bodyTemperature);
    const aqiVal = parseFloat(healthData.aqi);
    const risk = classifyRisk(hr, temp, aqiVal);

    const data = {
      userId: user.id,
      heartRate: hr,
      bodyTemperature: temp,
      aqi: aqiVal,
      activityLevel: healthData.activityLevel,
      riskLevel: risk
    };

    try {
      mockStorage.addHealthData(data);
      if (risk !== 'low') {
        let alertMsg = '';
        if (hr < 60 || hr > 100) alertMsg = `Abnormal heart rate: ${hr} bpm`;
        else if (aqiVal > 150) alertMsg = `High pollution: AQI ${aqiVal}`;
        else if (temp > 38) alertMsg = `High temperature: ${temp}°C`;
        else alertMsg = `Risk level: ${risk}`;

        mockStorage.addAlert({
          userId: user.id,
          alertType: 'health_warning',
          severity: risk,
          message: alertMsg
        });
      }
      setMessage(`Health data submitted! Risk Level: ${risk.toUpperCase()}`);
      setHealthData({ heartRate: '', bodyTemperature: '', aqi: '', activityLevel: 'moderate' });
      fetchData();
      setTimeout(() => setMessage(''), 5000);
    } catch (err) {
      setMessage('Failed to submit health data');
      setTimeout(() => setMessage(''), 5000);
    }
  };

  return (
    <div className="min-vh-100 bg-white p-4">
      <div className="container-fluid">
        <h1 className="display-4 fw-bold mb-4 text-dark">Health Dashboard</h1>

        {message && (
          <div className={`alert alert-dismissible fade show ${
            message.includes('submitted') 
              ? 'alert-success'
              : 'alert-danger'
          }`} role="alert">
            {message}
          </div>
        )}

        <div className="row g-4 mb-4">
          {/* Health Data Submission */}
          <div className="col-lg-6">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body">
                <h2 className="card-title h4 text-dark">Submit Health Data</h2>
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label text-dark">Heart Rate (bpm)</label>
                    <input
                      type="number"
                      value={healthData.heartRate}
                      onChange={(e) => setHealthData({...healthData, heartRate: e.target.value})}
                      placeholder="60-100"
                      className="form-control"
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label text-dark">Temperature (°C)</label>
                    <input
                      type="number"
                      step="0.1"
                      value={healthData.bodyTemperature}
                      onChange={(e) => setHealthData({...healthData, bodyTemperature: e.target.value})}
                      placeholder="36.5-37.5"
                      className="form-control"
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label text-dark">AQI</label>
                    <input
                      type="number"
                      value={healthData.aqi}
                      onChange={(e) => setHealthData({...healthData, aqi: e.target.value})}
                      placeholder="0-500"
                      className="form-control"
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label text-dark">Activity Level</label>
                    <select
                      value={healthData.activityLevel}
                      onChange={(e) => setHealthData({...healthData, activityLevel: e.target.value})}
                      className="form-select"
                    >
                      <option value="low">Low</option>
                      <option value="moderate">Moderate</option>
                      <option value="high">High</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="btn btn-primary w-100"
                  >
                    Submit
                  </button>
                </form>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body">
                <h2 className="card-title h4 text-dark">Your Statistics</h2>
                <div className="row g-3">
                  <div className="col-12">
                    <div className="card border-0 bg-light">
                      <div className="card-body text-center">
                        <p className="text-muted mb-2">Avg Heart Rate</p>
                        <p className="h3 fw-bold text-dark">{stats.avgHeartRate || 0} bpm</p>
                      </div>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="card border-0 bg-light">
                      <div className="card-body text-center">
                        <p className="text-muted mb-2">Avg Temperature</p>
                        <p className="h3 fw-bold text-dark">{stats.avgTemperature || 0}°C</p>
                      </div>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="card border-0 bg-light">
                      <div className="card-body text-center">
                        <p className="text-muted mb-2">Avg AQI</p>
                        <p className="h3 fw-bold text-dark">{stats.avgAqi || 0}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Data */}
        {allData.length > 0 && (
          <div className="card border-0 shadow-sm mb-4">
            <div className="card-body">
              <h2 className="card-title h4 text-dark">Recent Health Data</h2>
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr className="table-secondary">
                      <th>Heart Rate</th>
                      <th>Temp</th>
                      <th>AQI</th>
                      <th>Activity</th>
                      <th>Risk Level</th>
                      <th>Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {allData.slice(0, 10).map(data => (
                      <tr key={data.id}>
                        <td>{data.heartRate} bpm</td>
                        <td>{data.bodyTemperature}°C</td>
                        <td>{data.aqi}</td>
                        <td className="text-capitalize">{data.activityLevel}</td>
                        <td>
                          <span className={`badge ${
                            data.riskLevel === 'low' ? 'bg-success' :
                            data.riskLevel === 'medium' ? 'bg-warning' :
                            data.riskLevel === 'high' ? 'bg-danger' :
                            'bg-danger'
                          }`}>
                            {data.riskLevel.toUpperCase()}
                          </span>
                        </td>
                        <td className="small">{new Date(data.timestamp).toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Alerts */}
        {alerts.length > 0 && (
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h2 className="card-title h4 text-dark">Alerts</h2>
              <div className="d-flex flex-column gap-2">
                {alerts.map(alert => (
                  <div
                    key={alert.id}
                    className="alert mb-0"
                    style={{ background: '#f8f9fa', color: '#222', border: '1px solid #e0e0e0' }}
                  >
                    <p className="fw-bold mb-1" style={{ color: '#222' }}>{alert.message}</p>
                    <p className="small text-muted mb-0">{new Date(alert.createdAt).toLocaleString()}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
