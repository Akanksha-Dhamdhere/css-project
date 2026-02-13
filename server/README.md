# Countdown Timer Backend Server

Express.js REST API with MongoDB integration for the countdown timer application.

## 📦 Modules Included

- **Express** - Web framework for Node.js
- **MongoDB + Mongoose** - Database and ODM library
- **CORS** - Cross-Origin Resource Sharing support
- **Dotenv** - Environment variable management
- **Axios** - HTTP client for API requests
- **Bcryptjs** - Password hashing (ready for user auth)
- **JWT** - JSON Web Tokens (ready for authentication)
- **Nodemon** - Auto-reload during development

## 🚀 Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Environment**
   - Copy `.env.example` to `.env`
   - Update MongoDB connection string if needed
   - Default: `mongodb://localhost:27017/countdown-timer`

3. **Install MongoDB (if local)**
   - Download from https://www.mongodb.com/try/download/community
   - Or use MongoDB Atlas (cloud) and update MONGO_URI in .env

4. **Start the Server**
   ```bash
   npm run dev
   ```
   Server will run on `http://localhost:5000`

## 📁 Project Structure

```
server/
├── models/           # Database schemas
│   └── Timer.js     # Timer model
├── routes/          # API endpoints
│   └── timers.js    # Timer routes (CRUD)
├── server.js        # Main server file
├── package.json     # Dependencies
├── .env.example     # Environment variables template
└── README.md        # This file
```

## 🔌 API Endpoints

### Timer Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/timers` | Create a new timer |
| GET | `/api/timers` | Get all timers |
| GET | `/api/timers/:id` | Get timer by ID |
| PUT | `/api/timers/:id` | Update timer |
| DELETE | `/api/timers/:id` | Delete timer |
| GET | `/api/timers/stats/overview` | Get timer statistics |
| GET | `/api/health` | Health check |

## 📝 Timer Data Model

```javascript
{
  name: String,              // Timer name (required)
  duration: Number,          // Duration in seconds (required)
  category: String,          // work, study, exercise, meditation, break, other
  status: String,            // pending, running, paused, completed
  completedAt: Date,         // When timer was completed
  notes: String,             // Additional notes
  userId: String,            // For future user assignment
  createdAt: Date,           // Automatically created
  updatedAt: Date            // Automatically updated
}
```

## 📚 Example Requests

### Create a Timer
```bash
POST /api/timers
{
  "name": "Study Session",
  "duration": 1500,
  "category": "study",
  "notes": "Chapter 3 reading"
}
```

### Update Timer Status
```bash
PUT /api/timers/65a1b2c3d4e5f6g7h8i9j0k1
{
  "status": "completed",
  "completedAt": "2026-02-09T10:30:00Z"
}
```

## 🔐 Future Enhancements

- User authentication with JWT
- User-specific timers
- Timer history and analytics
- Email notifications
- Real-time updates with Socket.io

## 🛠️ Troubleshooting

**MongoDB Connection Error**
- Ensure MongoDB is running locally or check Atlas connection string
- Verify MONGO_URI in .env file

**CORS Error**
- Frontend and backend must be running
- Check CORS configuration in server.js

**Port Already in Use**
- Change PORT in .env file
- Or kill process: `lsof -i :5000` (Mac/Linux) or `netstat -ano | findstr :5000` (Windows)

## ✅ Ready to Use

The backend is fully configured and ready for you to:
- Save timer configurations to database
- Track timer history
- Store user preferences
- Generate analytics and reports

Start the server and integrate with the frontend!
