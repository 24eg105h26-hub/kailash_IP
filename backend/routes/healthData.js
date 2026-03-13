const express = require('express');
const router = express.Router();
const HealthData = require('../models/HealthData');

// Submit health data
router.post('/', async (req, res) => {
  try {
    const healthData = new HealthData(req.body);
    await healthData.save();
    res.status(201).json(healthData);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get health data for user
router.get('/', async (req, res) => {
  try {
    const { userId } = req.query;
    const data = await HealthData.find({ userId }).sort({ timestamp: -1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get health stats for user
router.get('/stats', async (req, res) => {
  try {
    const { userId } = req.query;
    const data = await HealthData.find({ userId });
    if (!data.length) return res.json({});
    const avgHeartRate = (data.reduce((sum, d) => sum + d.heartRate, 0) / data.length).toFixed(1);
    const avgTemperature = (data.reduce((sum, d) => sum + d.bodyTemperature, 0) / data.length).toFixed(1);
    const avgAqi = (data.reduce((sum, d) => sum + d.aqi, 0) / data.length).toFixed(1);
    res.json({ avgHeartRate, avgTemperature, avgAqi });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
