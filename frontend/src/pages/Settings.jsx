import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Settings() {
  const navigate = useNavigate();
  const user = JSON.parse(sessionStorage.getItem('currentUser') || 'null');
  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: true,
    dataCollection: true,
    healthAlerts: true,
    weeklyReports: true,
    theme: 'dark',
    language: 'en'
  });
  const [saved, setSaved] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  useEffect(() => {
    const savedSettings = JSON.parse(localStorage.getItem('userSettings') || 'null');
    if (savedSettings) {
      setSettings(savedSettings);
    }
  }, []);

  const handleSettingChange = (key, value) => {
    setSettings({
      ...settings,
      [key]: value
    });
  };

  const handleSaveSettings = () => {
    localStorage.setItem('userSettings', JSON.stringify(settings));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleDeleteAccount = () => {
    if (window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      localStorage.removeItem('currentUser');
      sessionStorage.removeItem('currentUser');
      localStorage.removeItem('userSettings');
      navigate('/login');
    }
  };

  const exportUserData = () => {
    const userData = {
      profile: user,
      settings: settings,
      exportDate: new Date().toISOString()
    };
    const dataStr = JSON.stringify(userData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `health-data-${Date.now()}.json`;
    link.click();
  };

  return (
    <div className="min-vh-100 bg-dark p-4" style={{backgroundImage: 'linear-gradient(135deg, #0a1929 0%, #1a2332 100%)'}}>
      <div className="container" style={{maxWidth: '600px'}}>
        <h1 className="display-4 fw-bold mb-4 text-light">Settings</h1>

        {saved && (
          <div className="alert alert-success alert-dismissible fade show mb-4">
            Settings saved successfully!
            <button type="button" className="btn-close" onClick={() => setSaved(false)}></button>
          </div>
        )}

        {/* Notification Settings */}
        <div className="card bg-secondary border-info mb-4">
          <div className="card-body">
            <h5 className="card-title text-light mb-4">Notification Settings</h5>
            
            <div className="mb-4">
              <div className="form-check form-switch">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="emailNotif"
                  checked={settings.emailNotifications}
                  onChange={(e) => handleSettingChange('emailNotifications', e.target.checked)}
                />
                <label className="form-check-label text-light" htmlFor="emailNotif">
                  Email Notifications
                </label>
                <p className="text-muted small ms-4">Receive health alerts via email</p>
              </div>
            </div>

            <div className="mb-4">
              <div className="form-check form-switch">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="pushNotif"
                  checked={settings.pushNotifications}
                  onChange={(e) => handleSettingChange('pushNotifications', e.target.checked)}
                />
                <label className="form-check-label text-light" htmlFor="pushNotif">
                  Push Notifications
                </label>
                <p className="text-muted small ms-4">Receive instant push notifications</p>
              </div>
            </div>

            <div className="mb-4">
              <div className="form-check form-switch">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="healthAlerts"
                  checked={settings.healthAlerts}
                  onChange={(e) => handleSettingChange('healthAlerts', e.target.checked)}
                />
                <label className="form-check-label text-light" htmlFor="healthAlerts">
                  Health Alerts
                </label>
                <p className="text-muted small ms-4">Critical health alerts notifications</p>
              </div>
            </div>

            <div className="mb-0">
              <div className="form-check form-switch">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="weeklyReports"
                  checked={settings.weeklyReports}
                  onChange={(e) => handleSettingChange('weeklyReports', e.target.checked)}
                />
                <label className="form-check-label text-light" htmlFor="weeklyReports">
                  Weekly Reports
                </label>
                <p className="text-muted small ms-4">Receive weekly health summary reports</p>
              </div>
            </div>
          </div>
        </div>

        {/* Privacy & Data */}
        <div className="card bg-secondary border-info mb-4">
          <div className="card-body">
            <h5 className="card-title text-light mb-4">Privacy & Data</h5>
            
            <div className="mb-4">
              <div className="form-check form-switch">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="dataCollection"
                  checked={settings.dataCollection}
                  onChange={(e) => handleSettingChange('dataCollection', e.target.checked)}
                />
                <label className="form-check-label text-light" htmlFor="dataCollection">
                  Allow Data Collection
                </label>
                <p className="text-muted small ms-4">Help improve the app with anonymous health data</p>
              </div>
            </div>

            <div className="mb-0">
              <button
                onClick={exportUserData}
                className="btn btn-primary btn-sm"
              >
                Download My Data
              </button>
              <p className="text-muted small mt-2 mb-0">Download your personal health data in JSON format</p>
            </div>
          </div>
        </div>

        {/* Preferences */}
        <div className="card bg-secondary border-info mb-4">
          <div className="card-body">
            <h5 className="card-title text-light mb-4">Preferences</h5>
            
            <div className="mb-4">
              <label className="form-label text-light">Theme</label>
              <select
                value={settings.theme}
                onChange={(e) => handleSettingChange('theme', e.target.value)}
                className="form-select bg-dark text-light border-info"
              >
                <option value="dark">Dark Mode</option>
                <option value="light">Light Mode</option>
                <option value="auto">Auto</option>
              </select>
            </div>

            <div className="mb-0">
              <label className="form-label text-light">Language</label>
              <select
                value={settings.language}
                onChange={(e) => handleSettingChange('language', e.target.value)}
                className="form-select bg-dark text-light border-info"
              >
                <option value="en">English</option>
                <option value="es">Espanol</option>
                <option value="fr">Francais</option>
                <option value="de">Deutsch</option>
              </select>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="d-grid gap-2 mb-4">
          <button
            onClick={handleSaveSettings}
            className="btn btn-success btn-lg"
          >
            Save Settings
          </button>
        </div>

        {/* Danger Zone */}
        <div className="card bg-danger border-danger">
          <div className="card-body">
            <h5 className="card-title text-white mb-3">Danger Zone</h5>
            <button
              onClick={() => setShowDeleteConfirm(!showDeleteConfirm)}
              className="btn btn-outline-light btn-sm"
            >
              Delete Account
            </button>
            {showDeleteConfirm && (
              <div className="mt-3 p-3 bg-dark rounded">
                <p className="text-white mb-3">
                  This will permanently delete your account and all associated data.
                </p>
                <button
                  onClick={handleDeleteAccount}
                  className="btn btn-danger me-2"
                >
                  Confirm Delete
                </button>
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  className="btn btn-secondary"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Settings;
