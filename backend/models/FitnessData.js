const mongoose = require('mongoose');

const fitnessDataSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  type: String,
  duration: Number,
  calories: Number,
  intensity: String,
  notes: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('FitnessData', fitnessDataSchema);
