import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockStorage } from '../utils/storage-new';
import '../styles/DietPlanner.css';

export default function DietPlanner() {
  const navigate = useNavigate();
  const [dietPlans, setDietPlans] = useState({});
  const [selectedDay, setSelectedDay] = useState('Monday');
  const [isEditing, setIsEditing] = useState(false);
  const [mealData, setMealData] = useState({
    breakfast: '',
    lunch: '',
    dinner: '',
    snacks: ''
  });
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [currentUser, setCurrentUser] = useState(null);

  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('currentUser') || 'null');
    if (user) {
      setCurrentUser(user);
      loadDietPlans(user.id);
    }
  }, []);

  useEffect(() => {
    loadMealForDay(selectedDay);
  }, [selectedDay, dietPlans]);

  const loadDietPlans = (userId) => {
    const plans = mockStorage.getDietPlans(userId);
    let formattedPlan = {};
    
    daysOfWeek.forEach(day => {
      formattedPlan[day] = {
        breakfast: '',
        lunch: '',
        dinner: '',
        snacks: ''
      };
    });

    if (plans.length > 0) {
      formattedPlan = { ...formattedPlan, ...plans[0].meals };
    }

    setDietPlans(formattedPlan);
  };

  const loadMealForDay = (day) => {
    if (dietPlans[day]) {
      setMealData(dietPlans[day]);
    } else {
      setMealData({
        breakfast: '',
        lunch: '',
        dinner: '',
        snacks: ''
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!mealData.breakfast || mealData.breakfast.trim() === '') {
      newErrors.breakfast = 'Please add breakfast meal';
    }
    if (!mealData.lunch || mealData.lunch.trim() === '') {
      newErrors.lunch = 'Please add lunch meal';
    }
    if (!mealData.dinner || mealData.dinner.trim() === '') {
      newErrors.dinner = 'Please add dinner meal';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setMealData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSaveMeal = () => {
    if (validateForm()) {
      const updatedPlans = { ...dietPlans };
      updatedPlans[selectedDay] = mealData;
      
      mockStorage.saveDietPlan({
        userId: currentUser.id,
        meals: updatedPlans
      });

      setDietPlans(updatedPlans);
      setIsEditing(false);
      setMessage(`Meal plan for ${selectedDay} saved successfully`);
      setTimeout(() => setMessage(''), 3000);
    }
  };

  const handleClear = () => {
    if (window.confirm(`Clear all meals for ${selectedDay}?`)) {
      const updatedPlans = { ...dietPlans };
      updatedPlans[selectedDay] = {
        breakfast: '',
        lunch: '',
        dinner: '',
        snacks: ''
      };
      setMealData(updatedPlans[selectedDay]);
      setMessage('Meals cleared');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  const getMealSummary = (day) => {
    const meals = dietPlans[day];
    if (!meals) return 'Not planned';
    
    const filledMeals = Object.values(meals).filter(m => m && m.trim() !== '').length;
    return `${filledMeals} meals`;
  };

  return (
    <div className="container-fluid bg-dark text-light min-vh-100 py-5">
      <div className="container">
        <button
          className="btn btn-outline-info mb-4"
          onClick={() => navigate(-1)}
        >
          Back
        </button>

        {message && (
          <div className="alert alert-success alert-dismissible fade show" role="alert">
            {message}
            <button
              type="button"
              className="btn-close btn-close-white"
              onClick={() => setMessage('')}
            />
          </div>
        )}

        <div className="row">
          <div className="col-lg-3 mb-4">
            <div className="card bg-secondary border-info">
              <div className="card-header bg-info bg-gradient">
                <h4 className="mb-0 text-dark">Weekly Plan</h4>
              </div>
              <div className="card-body p-2">
                <div className="d-flex flex-column gap-2">
                  {daysOfWeek.map(day => (
                    <button
                      key={day}
                      className={`btn btn-sm text-start ${
                        selectedDay === day ? 'btn-info' : 'btn-outline-info'
                      }`}
                      onClick={() => setSelectedDay(day)}
                    >
                      <div className="d-flex justify-content-between align-items-center">
                        <span className="fw-bold">{day}</span>
                        <small className="text-muted">{getMealSummary(day)}</small>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-9">
            <div className="card bg-secondary border-info">
              <div className="card-header bg-info bg-gradient">
                <h4 className="mb-0 text-dark">Meal Plan for {selectedDay}</h4>
              </div>
              <div className="card-body">
                {!isEditing ? (
                  <div className="meal-view">
                    <div className="row mb-3">
                      <div className="col-md-6 mb-3">
                        <div className="meal-card bg-dark p-3 border border-info rounded">
                          <h5 className="text-info fw-bold mb-2">Breakfast</h5>
                          <p className="text-light mb-0">
                            {mealData.breakfast || 'Not planned'}
                          </p>
                        </div>
                      </div>
                      <div className="col-md-6 mb-3">
                        <div className="meal-card bg-dark p-3 border border-info rounded">
                          <h5 className="text-info fw-bold mb-2">Lunch</h5>
                          <p className="text-light mb-0">
                            {mealData.lunch || 'Not planned'}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="row mb-4">
                      <div className="col-md-6 mb-3">
                        <div className="meal-card bg-dark p-3 border border-info rounded">
                          <h5 className="text-info fw-bold mb-2">Dinner</h5>
                          <p className="text-light mb-0">
                            {mealData.dinner || 'Not planned'}
                          </p>
                        </div>
                      </div>
                      <div className="col-md-6 mb-3">
                        <div className="meal-card bg-dark p-3 border border-info rounded">
                          <h5 className="text-info fw-bold mb-2">Snacks</h5>
                          <p className="text-light mb-0">
                            {mealData.snacks || 'Not planned'}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="d-flex gap-2">
                      <button
                        className="btn btn-info flex-grow-1"
                        onClick={() => setIsEditing(true)}
                      >
                        Edit Meals
                      </button>
                      <button
                        className="btn btn-warning flex-grow-1"
                        onClick={handleClear}
                      >
                        Clear Plan
                      </button>
                    </div>
                  </div>
                ) : (
                  <form className="meal-edit">
                    <div className="mb-3">
                      <label className="form-label text-info fw-bold">Breakfast</label>
                      <textarea
                        className={`form-control bg-dark text-light border-info ${errors.breakfast ? 'is-invalid' : ''}`}
                        name="breakfast"
                        value={mealData.breakfast}
                        onChange={handleChange}
                        rows="2"
                        placeholder="e.g., Oatmeal with berries, whole wheat toast, green tea"
                      />
                      {errors.breakfast && <div className="invalid-feedback d-block">{errors.breakfast}</div>}
                    </div>

                    <div className="mb-3">
                      <label className="form-label text-info fw-bold">Lunch</label>
                      <textarea
                        className={`form-control bg-dark text-light border-info ${errors.lunch ? 'is-invalid' : ''}`}
                        name="lunch"
                        value={mealData.lunch}
                        onChange={handleChange}
                        rows="2"
                        placeholder="e.g., Grilled chicken, brown rice, steamed vegetables"
                      />
                      {errors.lunch && <div className="invalid-feedback d-block">{errors.lunch}</div>}
                    </div>

                    <div className="mb-3">
                      <label className="form-label text-info fw-bold">Dinner</label>
                      <textarea
                        className={`form-control bg-dark text-light border-info ${errors.dinner ? 'is-invalid' : ''}`}
                        name="dinner"
                        value={mealData.dinner}
                        onChange={handleChange}
                        rows="2"
                        placeholder="e.g., Salmon, sweet potato, mixed greens salad"
                      />
                      {errors.dinner && <div className="invalid-feedback d-block">{errors.dinner}</div>}
                    </div>

                    <div className="mb-3">
                      <label className="form-label text-info fw-bold">Snacks (Optional)</label>
                      <textarea
                        className="form-control bg-dark text-light border-info"
                        name="snacks"
                        value={mealData.snacks}
                        onChange={handleChange}
                        rows="2"
                        placeholder="e.g., Almonds, Greek yogurt, fruit"
                      />
                    </div>

                    <div className="row">
                      <div className="col-6">
                        <div className="alert alert-info small">
                          <strong>Tip:</strong> Plan nutritious, balanced meals with adequate protein, carbs, and healthy fats.
                        </div>
                      </div>
                      <div className="col-6">
                        <div className="alert alert-warning small">
                          <strong>Remember:</strong> Adjust portions based on your fitness goals and dietary needs.
                        </div>
                      </div>
                    </div>

                    <div className="d-flex gap-2">
                      <button
                        type="button"
                        className="btn btn-success flex-grow-1"
                        onClick={handleSaveMeal}
                      >
                        Save Meal Plan
                      </button>
                      <button
                        type="button"
                        className="btn btn-secondary flex-grow-1"
                        onClick={() => {
                          setIsEditing(false);
                          loadMealForDay(selectedDay);
                          setErrors({});
                        }}
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>

            <div className="card bg-secondary border-info mt-4">
              <div className="card-header bg-info bg-gradient">
                <h5 className="mb-0 text-dark">Nutrition Tips</h5>
              </div>
              <div className="card-body">
                <div className="row">
                  <div className="col-md-6">
                    <h6 className="text-info fw-bold mb-2">Daily Goals</h6>
                    <ul className="list-unstyled text-light">
                      <li>Protein: 0.8-1g per pound of body weight</li>
                      <li>Water: 8-10 glasses daily</li>
                      <li>Vegetables: 5+ servings daily</li>
                      <li>Whole grains: Choose brown rice, oats, whole wheat</li>
                    </ul>
                  </div>
                  <div className="col-md-6">
                    <h6 className="text-info fw-bold mb-2">Food Recommendations</h6>
                    <ul className="list-unstyled text-light">
                      <li>Lean proteins: Chicken, fish, eggs, beans</li>
                      <li>Healthy fats: Nuts, avocado, olive oil</li>
                      <li>Fruits: Berries, apples, oranges, bananas</li>
                      <li>Limit: Processed foods, excess sugar, salt</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
