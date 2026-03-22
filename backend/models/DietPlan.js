const mongoose = require('mongoose');

const dietPlanSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  meals: {
    Monday: { breakfast: String, lunch: String, dinner: String, snacks: String },
    Tuesday: { breakfast: String, lunch: String, dinner: String, snacks: String },
    Wednesday: { breakfast: String, lunch: String, dinner: String, snacks: String },
    Thursday: { breakfast: String, lunch: String, dinner: String, snacks: String },
    Friday: { breakfast: String, lunch: String, dinner: String, snacks: String },
    Saturday: { breakfast: String, lunch: String, dinner: String, snacks: String },
    Sunday: { breakfast: String, lunch: String, dinner: String, snacks: String }
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('DietPlan', dietPlanSchema);
