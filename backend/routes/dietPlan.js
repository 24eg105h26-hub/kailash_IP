const express = require('express');
const router = express.Router();
const DietPlan = require('../models/DietPlan');

// Save or update diet plan for a user
router.post('/', async (req, res) => {
  try {
    const { userId, meals } = req.body;
    let plan = await DietPlan.findOne({ userId });
    if (plan) {
      plan.meals = meals;
      await plan.save();
    } else {
      plan = new DietPlan({ userId, meals });
      await plan.save();
    }
    res.status(201).json(plan);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get diet plan for a user
router.get('/', async (req, res) => {
  try {
    const { userId } = req.query;
    const plan = await DietPlan.findOne({ userId });
    res.json(plan || {});
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
