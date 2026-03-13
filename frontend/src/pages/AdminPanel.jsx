import React, { useState, useEffect } from 'react';
import { mockStorage } from '../utils/storage';

function AdminPanel() {
  const user = JSON.parse(sessionStorage.getItem('currentUser') || 'null');
  const [users, setUsers] = useState([]);
  const [cityStats, setCityStats] = useState({});
  const [selectedCity, setSelectedCity] = useState('');

  useEffect(() => {
    if (user.role !== 'admin') return;
    fetchAdminData();
  }, [user]);

  const fetchAdminData = () => {
    const allUsers = mockStorage.getAllUsers();
    setUsers(allUsers);
    const stats = mockStorage.getCityStats(selectedCity || 'All');
    setCityStats(stats);
  };

  const handleCityChange = (city) => {
    setSelectedCity(city);
  };

  if (user.role !== 'admin') {
    return (
      <div className="min-vh-100 bg-dark p-4" style={{backgroundImage: 'linear-gradient(135deg, #0a1929 0%, #1a2332 100%)'}}>
        <div className="container d-flex align-items-center justify-content-center" style={{minHeight: '100vh'}}>
          <div className="text-center">
            <h1 className="display-3 fw-bold text-danger">Access Denied</h1>
            <p className="text-light mt-4">Only admins can access this page</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-vh-100 bg-dark p-4" style={{backgroundImage: 'linear-gradient(135deg, #0a1929 0%, #1a2332 100%)'}}>
      <div className="container-fluid">
        <h1 className="display-4 fw-bold mb-4 text-light">Admin Panel</h1>

        {/* System Statistics */}
        <div className="row g-4 mb-4">
          <div className="col-lg-3 col-md-6">
            <div className="card bg-secondary border-info h-100">
              <div className="card-body text-center">
                <p className="text-muted small mb-2">Total Users</p>
                <p className="h2 fw-bold text-info">{users.length}</p>
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-md-6">
            <div className="card bg-secondary border-info h-100">
              <div className="card-body text-center">
                <p className="text-muted small mb-2">Active Citizens</p>
                <p className="h2 fw-bold text-success">{users.filter(u => u.role === 'citizen').length}</p>
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-md-6">
            <div className="card bg-secondary border-info h-100">
              <div className="card-body text-center">
                <p className="text-muted small mb-2">Doctors</p>
                <p className="h2 fw-bold text-warning">{users.filter(u => u.role === 'doctor').length}</p>
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-md-6">
            <div className="card bg-secondary border-info h-100">
              <div className="card-body text-center">
                <p className="text-muted small mb-2">Admins</p>
                <p className="h2 fw-bold text-danger">{users.filter(u => u.role === 'admin').length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* City Statistics */}
        <div className="card bg-secondary border-info mb-4">
          <div className="card-body">
            <h2 className="card-title h4 text-light">City Analytics</h2>
            <div className="mb-4">
              <label className="form-label text-light">Select City</label>
              <select
                value={selectedCity}
                onChange={(e) => {
                  handleCityChange(e.target.value);
                  setSelectedCity(e.target.value);
                }}
                className="form-select bg-dark text-light border-info"
              >
                <option value="">All Cities</option>
                <option value="New York">New York</option>
                <option value="Los Angeles">Los Angeles</option>
                <option value="Chicago">Chicago</option>
                <option value="Houston">Houston</option>
              </select>
            </div>

            {selectedCity && (
              <div className="row g-3">
                <div className="col-md-4">
                  <div className="card bg-dark border-info">
                    <div className="card-body text-center">
                      <p className="text-muted small mb-2">Avg Heart Rate</p>
                      <p className="h4 fw-bold text-info">{cityStats.avgHeartRate || 0} bpm</p>
                    </div>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="card bg-dark border-info">
                    <div className="card-body text-center">
                      <p className="text-muted small mb-2">Avg Temperature</p>
                      <p className="h4 fw-bold text-info">{cityStats.avgTemperature || 0}°C</p>
                    </div>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="card bg-dark border-info">
                    <div className="card-body text-center">
                      <p className="text-muted small mb-2">Avg AQI</p>
                      <p className="h4 fw-bold text-info">{cityStats.avgAqi || 0}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* User Management */}
        <div className="card bg-secondary border-info mb-4">
          <div className="card-body">
              <h2 className="card-title h4 text-light">User Management</h2>
              <div className="table-responsive">
                <table className="table table-dark table-hover">
                  <thead>
                    <tr className="table-info">
                      <th>Name</th>
                      <th>Email</th>
                      <th>Role</th>
                      <th>City</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(u => (
                    <tr key={u.id}>
                      <td className="fw-semibold">{u.name}</td>
                      <td>{u.email}</td>
                      <td>
                        <span className={`badge ${
                          u.role === 'admin' ? 'bg-danger' :
                          u.role === 'doctor' ? 'bg-warning' :
                          'bg-info'
                        }`}>
                          {u.role.toUpperCase()}
                        </span>
                      </td>
                      <td>{u.city || 'N/A'}</td>
                      <td>
                        <span className="badge bg-success">
                          ACTIVE
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* System Health */}
        <div className="card bg-secondary border-info">
          <div className="card-body">
            <h2 className="card-title h4 text-light">System Health</h2>
            <div className="row g-3">
              <div className="col-md-6">
                <div className="alert alert-success mb-0" role="alert">
                  <p className="fw-bold mb-1">Database: Operational</p>
                  <p className="small mb-0">All systems running normally</p>
                </div>
              </div>
              <div className="col-md-6">
                <div className="alert alert-success mb-0" role="alert">
                  <p className="fw-bold mb-1">Server: Operational</p>
                  <p className="small mb-0">Frontend running smoothly</p>
                </div>
              </div>
              <div className="col-md-6">
                <div className="alert alert-info mb-0" role="alert">
                  <p className="fw-bold mb-1">Data Storage: LocalStorage</p>
                  <p className="small mb-0">Using browser storage for mock data</p>
                </div>
              </div>
              <div className="col-md-6">
                <div className="alert alert-info mb-0" role="alert">
                  <p className="fw-bold mb-1">Users: {users.length}</p>
                  <p className="small mb-0">Total registered users</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminPanel;
