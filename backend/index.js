const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/health-monitoring';
mongoose.connect(mongoURI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const db = mongoose.connection;
db.on('error', console.error.bind(console, 'MongoDB connection error:'));
db.once('open', () => {
  console.log('Connected to MongoDB');
});

// Example route
app.get('/', (req, res) => {
  res.send('Health Monitoring Backend Running');
});

// User routes
const userRoutes = require('./routes/user');
app.use('/api/users', userRoutes);

// Health data routes
const healthDataRoutes = require('./routes/healthData');
app.use('/api/health-data', healthDataRoutes);

// Alerts routes
const alertsRoutes = require('./routes/alerts');
app.use('/api/alerts', alertsRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
