// Mock data service using localStorage

export const mockStorage = {
  // Initialize mock data
  init: () => {
    if (!localStorage.getItem('users')) {
      localStorage.setItem('users', JSON.stringify([
        { id: 1, name: 'Admin User', email: 'admin@test.com', password: 'admin123', role: 'admin', city: 'New York', phone: '9876543210' },
        { id: 2, name: 'Dr. Smith', email: 'doctor@test.com', password: 'doc123', role: 'doctor', city: 'New York', phone: '9876543211' },
        { id: 3, name: 'John Citizen', email: 'citizen@test.com', password: 'user123', role: 'citizen', city: 'New York', phone: '9876543212' },
      ]));
    }
    if (!localStorage.getItem('healthData')) {
      localStorage.setItem('healthData', JSON.stringify([
        { id: 1, userId: 3, heartRate: 72, bodyTemperature: 37.2, aqi: 85, activityLevel: 'moderate', riskLevel: 'low', timestamp: new Date().toISOString() },
        { id: 2, userId: 3, heartRate: 68, bodyTemperature: 36.8, aqi: 90, activityLevel: 'low', riskLevel: 'low', timestamp: new Date().toISOString() },
      ]));
    }
    if (!localStorage.getItem('alerts')) {
      localStorage.setItem('alerts', JSON.stringify([
        { id: 1, userId: 3, alertType: 'abnormal_heart_rate', severity: 'medium', message: 'Heart rate slightly elevated', isRead: false, createdAt: new Date().toISOString() },
      ]));
    }
    if (!localStorage.getItem('messages')) {
      localStorage.setItem('messages', JSON.stringify([]));
    }
    if (!localStorage.getItem('appointments')) {
      localStorage.setItem('appointments', JSON.stringify([]));
    }
  },

  // User operations
  getUser: (email, password) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    return users.find(u => u.email === email && u.password === password);
  },

  getAllUsers: () => {
    return JSON.parse(localStorage.getItem('users') || '[]');
  },

  addUser: (user) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    user.id = Math.max(...users.map(u => u.id || 0), 0) + 1;
    users.push(user);
    localStorage.setItem('users', JSON.stringify(users));
    return user;
  },

  // Health Data
  addHealthData: (data) => {
    const allData = JSON.parse(localStorage.getItem('healthData') || '[]');
    data.id = Math.max(...allData.map(d => d.id || 0), 0) + 1;
    data.timestamp = new Date().toISOString();
    allData.push(data);
    localStorage.setItem('healthData', JSON.stringify(allData));
    return data;
  },

  getUserHealthData: (userId) => {
    const allData = JSON.parse(localStorage.getItem('healthData') || '[]');
    return allData.filter(d => d.userId === userId).sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  },

  // Alerts
  getAlerts: (userId) => {
    const alerts = JSON.parse(localStorage.getItem('alerts') || '[]');
    return alerts.filter(a => a.userId === userId).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  },

  addAlert: (alert) => {
    const alerts = JSON.parse(localStorage.getItem('alerts') || '[]');
    alert.id = Math.max(...alerts.map(a => a.id || 0), 0) + 1;
    alert.createdAt = new Date().toISOString();
    alerts.push(alert);
    localStorage.setItem('alerts', JSON.stringify(alerts));
    return alert;
  },

  // Messages
  getMessages: (userId) => {
    const messages = JSON.parse(localStorage.getItem('messages') || '[]');
    return messages.filter(m => m.recipientId === userId || m.senderId === userId);
  },

  sendMessage: (message) => {
    const messages = JSON.parse(localStorage.getItem('messages') || '[]');
    message.id = Math.max(...messages.map(m => m.id || 0), 0) + 1;
    message.createdAt = new Date().toISOString();
    messages.push(message);
    localStorage.setItem('messages', JSON.stringify(messages));
    return message;
  },

  // Appointments
  getAppointments: (userId) => {
    const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
    return appointments.filter(a => a.userId === userId);
  },

  bookAppointment: (appointment) => {
    const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
    appointment.id = Math.max(...appointments.map(a => a.id || 0), 0) + 1;
    appointment.createdAt = new Date().toISOString();
    appointments.push(appointment);
    localStorage.setItem('appointments', JSON.stringify(appointments));
    return appointment;
  },

  // Statistics
  getStats: (userId) => {
    const data = JSON.parse(localStorage.getItem('healthData') || '[]').filter(d => d.userId === userId);
    if (data.length === 0) return { avgHeartRate: 0, avgTemperature: 0, avgAqi: 0 };
    return {
      avgHeartRate: (data.reduce((sum, d) => sum + d.heartRate, 0) / data.length).toFixed(1),
      avgTemperature: (data.reduce((sum, d) => sum + d.bodyTemperature, 0) / data.length).toFixed(1),
      avgAqi: (data.reduce((sum, d) => sum + d.aqi, 0) / data.length).toFixed(1),
    };
  },

  // Admin - City stats
  getCityStats: (city) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]').filter(u => u.city === city).map(u => u.id);
    const data = JSON.parse(localStorage.getItem('healthData') || '[]').filter(d => users.includes(d.userId));
    if (data.length === 0) return { avgHeartRate: 0, avgTemperature: 0, avgAqi: 0 };
    return {
      avgHeartRate: (data.reduce((sum, d) => sum + d.heartRate, 0) / data.length).toFixed(1),
      avgTemperature: (data.reduce((sum, d) => sum + d.bodyTemperature, 0) / data.length).toFixed(1),
      avgAqi: (data.reduce((sum, d) => sum + d.aqi, 0) / data.length).toFixed(1),
    };
  },

  // Get User by ID
  getUserById: (userId) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    return users.find(u => u.id === userId);
  },

  // Recommendations
  getRecommendations: (userId) => {
    return JSON.parse(localStorage.getItem('recommendations') || '[]').filter(r => r.userId === userId);
  },

  saveRecommendations: (recommendations) => {
    localStorage.setItem('recommendations', JSON.stringify(recommendations));
  },
};

// Initialize on module load
mockStorage.init();
