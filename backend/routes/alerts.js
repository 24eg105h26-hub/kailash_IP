const express = require('express');
const router = express.Router();
const Alert = require('../models/Alert');

// Create alert
router.post('/', async (req, res) => {
  try {
    const alert = new Alert(req.body);
    await alert.save();
    res.status(201).json(alert);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get alerts for user
router.get('/', async (req, res) => {
  try {
    const { userId } = req.query;
    const alerts = await Alert.find({ userId }).sort({ createdAt: -1 });
    res.json(alerts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
