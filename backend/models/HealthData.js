const mongoose = require('mongoose');

const healthDataSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  heartRate: Number,
  bodyTemperature: Number,
  aqi: Number,
  activityLevel: String,
  riskLevel: String,
  timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('HealthData', healthDataSchema);
