const express = require('express');
const router = express.Router();
const FitnessData = require('../models/FitnessData');

// Add fitness data
router.post('/', async (req, res) => {
  try {
    const fitness = new FitnessData(req.body);
    await fitness.save();
    res.status(201).json(fitness);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get fitness data for user
router.get('/', async (req, res) => {
  try {
    const { userId } = req.query;
    const data = await FitnessData.find({ userId }).sort({ createdAt: -1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
