# AI Urban Health Monitoring System

A comprehensive full-stack web application for monitoring and analyzing urban health data with AI-powered alerts and administrative analytics.

## Features

### 1. User Management
- **User Registration & Login** - Secure authentication with role-based access
- **Role-Based Access** - Admin, Citizen, and Doctor roles with different permissions
- **Profile Management** - Users can update their personal health information

### 2. Health Data Submission
- Users can enter:
  - Heart Rate (bpm)
  - Body Temperature (°C)
  - Air Quality Index (AQI)
  - Activity Level (Low, Moderate, High)
- Automatic timestamp recording
- Real-time risk level classification

### 3. Real-Time Health Monitoring
- Display latest health readings
- Show daily/weekly averages
- Track environmental conditions
- Visual health statistics dashboard

### 4. AI-Based Alert System
- Detects abnormal heart rate (< 60 or > 100 bpm)
- Detects high pollution levels (AQI > 150)
- Detects high temperature (> 38°C)
- Classifies risk levels:
  - Low
  - Medium
  - High
  - Critical
- Sends warning notifications automatically

### 5. Personalized Dashboard
- View personal health summary
- Graphical representation of health trends
- Alert history and notifications
- Risk analysis reports
- 7-day health statistics

### 6. Search & Filter Function
- Filter health data by date range
- Search by risk level
- View alert history with filtering

### 7. Admin Panel
- View all registered users
- Monitor city-wide health data
- Generate comprehensive reports
- View high-risk user alerts
- Access city-specific statistics

### 8. Reporting & Analytics
- Average health metrics by city
- AQI trends analysis
- High-risk user reports
- Monthly health summaries
- Real-time alerts dashboard

### 9. Appointment Booking (Optional)
- Book doctor consultation
- View appointment status
- Doctor schedule management

### 10. Data Security
- Secure JWT-based authentication
- Encrypted password storage (bcryptjs)
- Role-based access control (RBAC)
- Database validation and sanitization
- Secure environment variables

## Project Structure

```
health-monitoring-app/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── HealthData.js
│   │   ├── Alert.js
│   │   └── Appointment.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── users.js
│   │   ├── healthData.js
│   │   ├── alerts.js
│   │   ├── appointments.js
│   │   └── admin.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   └── Navbar.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   └── AdminPanel.jsx
│   │   ├── utils/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── index.js
│   │   ├── App.css
│   │   └── index.css
│   ├── package.json
│   └── .env.example
└── README.md
```

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or cloud)

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file based on `.env.example`:
```bash
MONGODB_URI=mongodb://localhost:27017/health-monitoring
JWT_SECRET=your_jwt_secret_key_here
PORT=5000
NODE_ENV=development
```

4. Start the backend server:
```bash
npm start
# or for development with auto-reload:
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file:
```bash
REACT_APP_API_URL=http://localhost:5000/api
```

4. Start the frontend development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### User Management
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users/all` - Get all users (admin only)

### Health Data
- `POST /api/health-data/submit` - Submit health data
- `GET /api/health-data/my-data` - Get user's health data
- `GET /api/health-data/stats` - Get health statistics

### Alerts
- `GET /api/alerts` - Get user's alerts
- `PUT /api/alerts/:alertId/read` - Mark alert as read
- `GET /api/alerts/unread/count` - Get unread alerts count

### Appointments
- `POST /api/appointments/book` - Book an appointment
- `GET /api/appointments/my-appointments` - Get user's appointments
- `PUT /api/appointments/:appointmentId/status` - Update appointment status

### Admin
- `GET /api/admin/users` - Get all users
- `GET /api/admin/city-stats/:city` - Get city-wide statistics
- `GET /api/admin/high-risk-report` - Get high-risk users report
- `GET /api/admin/alerts-summary` - Get alerts summary
- `GET /api/admin/monthly-report/:month/:year` - Get monthly report

## Usage

### For Citizens
1. Register with your email and city
2. Login to your dashboard
3. Submit your health data regularly
4. View your health statistics and trends
5. Receive alerts for abnormal health conditions
6. Book appointments with doctors if needed

### For Doctors
1. Register as a doctor
2. View your appointment schedule
3. Access patient health data through appointments

### For Admins
1. Login with admin credentials
2. Access the Admin Dashboard
3. Monitor city-wide health statistics
4. View high-risk users
5. Generate monthly reports
6. Track pollution levels and health trends

## AI Alert Classification

The system uses intelligent classification to determine risk levels:

- **Low Risk**: Normal heart rate (60-100 bpm), normal temperature (36.1-37.5°C), AQI < 100
- **Medium Risk**: Slight deviations or moderate pollution
- **High Risk**: Significant abnormalities or high pollution
- **Critical Risk**: Severe abnormalities requiring immediate attention

## Technologies Used

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin requests

### Frontend
- **React** - UI library
- **React Router** - Navigation
- **Axios** - HTTP client
- **Tailwind CSS** - Styling
- **Chart.js** - Data visualization (optional)

## Security Features

- ✅ JWT token-based authentication
- ✅ Password hashing with bcryptjs
- ✅ Role-based access control
- ✅ Environment variable protection
- ✅ CORS configuration
- ✅ Input validation

## Future Enhancements

- [ ] Email notifications for critical alerts
- [ ] SMS alerts for high-risk users
- [ ] Wearable device integration
- [ ] Advanced analytics and ML predictions
- [ ] Mobile app for iOS/Android
- [ ] Real-time notifications with WebSockets
- [ ] Export reports as PDF
- [ ] Multi-language support

## License

MIT License - feel free to use this project for educational and commercial purposes.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Support

For support, email support@healthmonitoring.com or open an issue in the repository.
"# kailash_IP" 
