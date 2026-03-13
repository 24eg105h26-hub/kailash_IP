// Mock data service using localStorage

export const mockStorage = {
  init: function() {
    if (!localStorage.getItem('users')) {
      const users = [
        { id: '1', name: 'Admin User', email: 'admin@test.com', password: 'password', role: 'admin', city: 'New York', phone: '555-0001', height: 180, weight: 75 },
        { id: '2', name: 'Dr. Smith', email: 'doctor@test.com', password: 'password', role: 'doctor', city: 'Los Angeles', phone: '555-0002', specialization: 'Cardiology' },
        { id: '3', name: 'John Citizen', email: 'citizen@test.com', password: 'password', role: 'citizen', city: 'Chicago', phone: '555-0003', height: 175, weight: 70 }
      ];
      localStorage.setItem('users', JSON.stringify(users));
    }

    if (!localStorage.getItem('healthData')) {
      const healthData = [
        { id: 'h1', userId: '3', heartRate: 72, bodyTemperature: 37.2, aqi: 85, activityLevel: 'moderate', riskLevel: 'low', timestamp: new Date(Date.now() - 86400000).toISOString() },
        { id: 'h2', userId: '3', heartRate: 75, bodyTemperature: 37.1, aqi: 90, activityLevel: 'high', riskLevel: 'low', timestamp: new Date(Date.now() - 43200000).toISOString() }
      ];
      localStorage.setItem('healthData', JSON.stringify(healthData));
    }

    if (!localStorage.getItem('appointments')) {
      localStorage.setItem('appointments', JSON.stringify([]));
    }

    if (!localStorage.getItem('fitnessData')) {
      localStorage.setItem('fitnessData', JSON.stringify([]));
    }

    if (!localStorage.getItem('dietPlans')) {
      localStorage.setItem('dietPlans', JSON.stringify([]));
    }

    if (!localStorage.getItem('feedback')) {
      localStorage.setItem('feedback', JSON.stringify([]));
    }

    if (!localStorage.getItem('alerts')) {
      localStorage.setItem('alerts', JSON.stringify([]));
    }

    if (!localStorage.getItem('messages')) {
      localStorage.setItem('messages', JSON.stringify([]));
    }

    if (!localStorage.getItem('reports')) {
      localStorage.setItem('reports', JSON.stringify([]));
    }
  },

  // User operations
  getUser: function(email, password) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    return users.find(u => u.email === email && u.password === password) || null;
  },

  addUser: function(userData) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    if (users.find(u => u.email === userData.email)) return null;
    const newUser = {
      id: 'user-' + Date.now(),
      ...userData,
      height: userData.height || 0,
      weight: userData.weight || 0
    };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    return newUser;
  },

  getAllUsers: function() {
    return JSON.parse(localStorage.getItem('users') || '[]');
  },

  getUserById: function(userId) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    return users.find(u => u.id === userId) || null;
  },

  updateUser: function(userId, updates) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const index = users.findIndex(u => u.id === userId);
    if (index !== -1) {
      users[index] = { ...users[index], ...updates };
      localStorage.setItem('users', JSON.stringify(users));
      return users[index];
    }
    return null;
  },

  // Health Data
  getUserHealthData: function(userId) {
    const data = JSON.parse(localStorage.getItem('healthData') || '[]');
    return data.filter(d => d.userId === userId).sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  },

  addHealthData: function(data) {
    const allData = JSON.parse(localStorage.getItem('healthData') || '[]');
    const newData = {
      id: 'h-' + Date.now(),
      timestamp: new Date().toISOString(),
      ...data
    };
    allData.push(newData);
    localStorage.setItem('healthData', JSON.stringify(allData));
    return newData;
  },

  getStats: function(userId) {
    const data = this.getUserHealthData(userId);
    if (data.length === 0) return { avgHeartRate: 0, avgTemperature: 0, avgAqi: 0 };
    
    const avgHeartRate = Math.round(data.reduce((sum, d) => sum + d.heartRate, 0) / data.length);
    const avgTemperature = parseFloat((data.reduce((sum, d) => sum + d.bodyTemperature, 0) / data.length).toFixed(1));
    const avgAqi = Math.round(data.reduce((sum, d) => sum + d.aqi, 0) / data.length);

    return { avgHeartRate, avgTemperature, avgAqi };
  },

  getCityStats: function(city) {
    const data = JSON.parse(localStorage.getItem('healthData') || '[]');
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    let filteredData = data;
    if (city && city !== 'All') {
      const cityUsers = users.filter(u => u.city === city).map(u => u.id);
      filteredData = data.filter(d => cityUsers.includes(d.userId));
    }

    if (filteredData.length === 0) return { avgHeartRate: 0, avgTemperature: 0, avgAqi: 0 };
    
    return {
      avgHeartRate: Math.round(filteredData.reduce((sum, d) => sum + d.heartRate, 0) / filteredData.length),
      avgTemperature: parseFloat((filteredData.reduce((sum, d) => sum + d.bodyTemperature, 0) / filteredData.length).toFixed(1)),
      avgAqi: Math.round(filteredData.reduce((sum, d) => sum + d.aqi, 0) / filteredData.length)
    };
  },

  // Alerts
  getAlerts: function(userId) {
    const alerts = JSON.parse(localStorage.getItem('alerts') || '[]');
    return alerts.filter(a => a.userId === userId).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  },

  addAlert: function(alertData) {
    const alerts = JSON.parse(localStorage.getItem('alerts') || '[]');
    const newAlert = {
      id: 'alert-' + Date.now(),
      createdAt: new Date().toISOString(),
      ...alertData
    };
    alerts.push(newAlert);
    localStorage.setItem('alerts', JSON.stringify(alerts));
    return newAlert;
  },

  // Appointments
  getAppointments: function(userId) {
    const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
    return appointments.filter(a => a.userId === userId || a.doctorId === userId).sort((a, b) => new Date(b.date) - new Date(a.date));
  },

  bookAppointment: function(appointmentData) {
    const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
    const newAppointment = {
      id: 'apt-' + Date.now(),
      status: 'scheduled',
      bookedAt: new Date().toISOString(),
      ...appointmentData
    };
    appointments.push(newAppointment);
    localStorage.setItem('appointments', JSON.stringify(appointments));
    return newAppointment;
  },

  updateAppointment: function(appointmentId, updates) {
    const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
    const index = appointments.findIndex(a => a.id === appointmentId);
    if (index !== -1) {
      appointments[index] = { ...appointments[index], ...updates };
      localStorage.setItem('appointments', JSON.stringify(appointments));
      return appointments[index];
    }
    return null;
  },

  // Fitness Tracker
  getFitnessData: function(userId) {
    const fitness = JSON.parse(localStorage.getItem('fitnessData') || '[]');
    return fitness.filter(f => f.userId === userId).sort((a, b) => new Date(b.date) - new Date(a.date));
  },

  addFitnessRecord: function(fitnessData) {
    const fitness = JSON.parse(localStorage.getItem('fitnessData') || '[]');
    const newRecord = {
      id: 'fit-' + Date.now(),
      date: new Date().toISOString(),
      ...fitnessData
    };
    fitness.push(newRecord);
    localStorage.setItem('fitnessData', JSON.stringify(fitness));
    return newRecord;
  },

  // Diet Planner
  getDietPlans: function(userId) {
    const plans = JSON.parse(localStorage.getItem('dietPlans') || '[]');
    return plans.filter(p => p.userId === userId);
  },

  saveDietPlan: function(dietData) {
    const plans = JSON.parse(localStorage.getItem('dietPlans') || '[]');
    const existing = plans.find(p => p.userId === dietData.userId);
    if (existing) {
      existing.meals = dietData.meals;
      existing.updatedAt = new Date().toISOString();
    } else {
      plans.push({
        id: 'diet-' + Date.now(),
        ...dietData,
        createdAt: new Date().toISOString()
      });
    }
    localStorage.setItem('dietPlans', JSON.stringify(plans));
    return dietData;
  },

  // Feedback
  submitFeedback: function(feedbackData) {
    const feedback = JSON.parse(localStorage.getItem('feedback') || '[]');
    const newFeedback = {
      id: 'fb-' + Date.now(),
      submittedAt: new Date().toISOString(),
      ...feedbackData
    };
    feedback.push(newFeedback);
    localStorage.setItem('feedback', JSON.stringify(feedback));
    return newFeedback;
  },

  getFeedback: function(userId) {
    const feedback = JSON.parse(localStorage.getItem('feedback') || '[]');
    return feedback.filter(f => f.userId === userId).sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt));
  },

  getAllFeedback: function() {
    return JSON.parse(localStorage.getItem('feedback') || '[]');
  },

  // Messages
  sendMessage: function(messageData) {
    const messages = JSON.parse(localStorage.getItem('messages') || '[]');
    const newMessage = {
      id: 'msg-' + Date.now(),
      timestamp: new Date().toISOString(),
      ...messageData
    };
    messages.push(newMessage);
    localStorage.setItem('messages', JSON.stringify(messages));
    return newMessage;
  },

  getMessages: function(userId) {
    const messages = JSON.parse(localStorage.getItem('messages') || '[]');
    return messages.filter(m => m.recipientId === userId || m.senderId === userId);
  }
};
