# 🚀 Full-Stack Countdown Timer - Complete Guide

## 📊 Project Overview

A modern, full-stack countdown timer application with:
- ✨ Beautiful, responsive React frontend with animations
- 🔌 Express.js REST API backend
- 💾 MongoDB database for timer persistence
- 📊 Analytics and statistics tracking
- 🎨 Premium dark theme with gradients and glassmorphism

## 📁 Project Structure

```
CSS Project/
├── src/                          # React Frontend
│   ├── pages/
│   │   ├── Home.jsx             # Main timer page
│   │   ├── History.jsx          # Saved timers history
│   │   └── Stats.jsx            # Analytics dashboard
│   ├── components/
│   │   └── Countdown.jsx        # Timer component
│   ├── services/
│   │   └── api.js              # Backend API communication
│   ├── App.jsx                 # Main app with navigation
│   ├── main.jsx                # Entry point
│   └── styles.css              # Global styles
├── server/                       # Express Backend
│   ├── models/
│   │   └── Timer.js            # MongoDB Timer schema
│   ├── routes/
│   │   └── timers.js           # API endpoints (CRUD)
│   ├── server.js               # Express server
│   ├── package.json
│   ├── .env.local              # Server config
│   └── README.md
├── .env.local                   # Frontend config
├── vite.config.js
├── package.json
└── SETUP_GUIDE.md

```

## 🛠️ Technology Stack

### Frontend
- **React 18** - UI library
- **Vite** - Lightning-fast build tool
- **Framer Motion** - Smooth animations
- **React Icons** - Professional icons
- **Axios** - HTTP client

### Backend
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM + schema validation
- **CORS** - Cross-origin requests
- **Bcryptjs** - Password hashing (ready for auth)
- **JWT** - Authentication tokens

### Design
- **Modern CSS** - Glassmorphism, gradients, animations
- **Responsive** - Mobile, tablet, desktop optimized
- **Dark Theme** - Easy on the eyes

## 🎯 Features

### Timer Features
✅ Create custom timers (hours, minutes, seconds)  
✅ Preset time buttons (5m, 15m, 25m, 45m, 1h)  
✅ Start/Pause/Reset controls  
✅ Sound notifications (with mute)  
✅ Progress bar visualization  
✅ Completion messages  

### Database Features
✅ Save timer sessions to MongoDB  
✅ View complete timer history  
✅ Filter by status (completed, pending)  
✅ Update/delete timers  
✅ Categorize timers (work, study, exercise, etc.)  
✅ Add notes to timers  

### Analytics
✅ Total timers created  
✅ Completion statistics  
✅ Time tracked by category  
✅ Overall productivity metrics  
✅ Visual stat cards  

### UI/UX
✅ Beautiful dark theme  
✅ Smooth animations  
✅ Responsive design  
✅ Icon-based controls  
✅ Intuitive navigation  
✅ Status indicators  

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ ([Download](https://nodejs.org))
- MongoDB ([Local](https://www.mongodb.com/try/download/community) or [Atlas Cloud](https://www.mongodb.com/cloud/atlas))
- npm or yarn

### Step 1: Install Frontend Dependencies

```bash
cd "d:\Akanksha\Micro-projects\CSS Project"
npm install
```

### Step 2: Install Backend Dependencies

```bash
cd server
npm install
```

### Step 3: Setup MongoDB

**Option A: Local MongoDB**
1. Download and install MongoDB Community Server
2. Start MongoDB service
3. Verify it's running on `mongodb://localhost:27017`

**Option B: MongoDB Atlas (Cloud)**
1. Create account: https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Get connection string
4. Update `.env.local` with your connection string

### Step 4: Configure Environment Variables

**Frontend (.env.local)**
```env
VITE_API_URL=http://localhost:5000/api
```

**Backend (server/.env.local)**
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/countdown-timer
JWT_SECRET=your_secret_key_change_in_production
NODE_ENV=development
```

### Step 5: Start the Application

**Terminal 1 - Start Backend**
```bash
cd server
npm run dev
# Backend runs on http://localhost:5000
```

**Terminal 2 - Start Frontend**
```bash
npm run dev
# Frontend runs on http://localhost:3003 (or check terminal output)
```

Visit `http://localhost:3003` in your browser! 🎉

## 📱 Using the Application

### Home Page (Timer)
1. **Set Time** - Use inputs or click preset buttons
2. **Start** - Begin countdown
3. **Sound** - Toggle speaker icon for notifications
4. **Save** - Enter name, select category, save to database
5. **Observe** - Watch progress bar and time remaining

### History Page
1. **View All Timers** - See your saved countdown sessions
2. **Filter** - By status (completed/pending)
3. **Manage** - Mark complete or delete timers
4. **Refresh** - Reload from database

### Stats Page
1. **Overview** - Key metrics at a glance
2. **Categories** - Breakdown by timer category
3. **Completion Rate** - Your productivity percentage
4. **Total Time** - How much time you've tracked

## 🔌 API Endpoints

All endpoints require the backend running on `http://localhost:5000`

### Timer Routes
| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | `/api/timers` | Create timer |
| GET | `/api/timers` | Get all timers |
| GET | `/api/timers/:id` | Get single timer |
| PUT | `/api/timers/:id` | Update timer |
| DELETE | `/api/timers/:id` | Delete timer |
| GET | `/api/timers/stats/overview` | Get statistics |

### Request Example
```javascript
// Create a timer
POST http://localhost:5000/api/timers

{
  "name": "Study Session",
  "duration": 1500,
  "category": "study",
  "notes": "Chapter 3 reading"
}
```

## 📊 Database Schema

### Timer Model
```javascript
{
  name: String,           // Timer name
  duration: Number,       // Duration in seconds
  category: String,       // work, study, exercise, meditation, break, other
  status: String,         // pending, running, paused, completed
  completedAt: Date,      // When completed
  notes: String,          // Additional notes
  userId: String,         // For future user support
  createdAt: Date,        // Auto-generated
  updatedAt: Date         // Auto-generated
}
```

## 🎨 Design System

### Color Palette
- **Primary** - Indigo (#6366f1)
- **Secondary** - Pink (#ec4899)
- **Accent** - Amber (#f59e0b)
- **Success** - Green (#10b981)
- **Danger** - Red (#ef4444)
- **Background** - Dark Navy

### Features
- Glassmorphism cards
- Gradient text and backgrounds
- Smooth transitions
- Responsive grid layouts
- Dark theme optimized

## 🔄 Frontend-Backend Communication

The frontend uses Axios to communicate with the backend via `src/services/api.js`:

```javascript
import { timerAPI } from '../services/api'

// Save a timer
const response = await timerAPI.createTimer({
  name: 'My Timer',
  duration: 1500,
  category: 'study'
})

// Get all timers
const timers = await timerAPI.getAllTimers()

// Update status
await timerAPI.updateTimer(id, { status: 'completed' })
```

## 🔐 Future Enhancements

### Ready to Implement
- User authentication (JWT + Bcryptjs already installed)
- User-specific timers
- Email notifications
- Timer templates
- Bulk operations

### Advanced Features
- Real-time updates (Socket.io)
- Timer sharing
- Export reports
- Mobile app (React Native)
- Timer categories dashboard
- Leaderboards
- Integration with calendar apps

## 🧪 Testing the API

Use tools like Postman or cURL:

```bash
# Get all timers
curl http://localhost:5000/api/timers

# Create a timer
curl -X POST http://localhost:5000/api/timers \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","duration":900,"category":"test"}'

# Get stats
curl http://localhost:5000/api/timers/stats/overview
```

## 🐛 Troubleshooting

### Backend won't start
- Check MongoDB is running
- Verify port 5000 is available
- Check `.env.local` has correct MONGO_URI

### Can't connect to backend from frontend
- Ensure backend is running (`npm run dev` in server folder)
- Check API URL in frontend `.env.local`
- Look for CORS errors in browser console

### No data showing in History/Stats
- Backend must be running
- Create at least one timer on Home page
- Click "Save to Database"
- Refresh History page

### MongoDB connection error
- For local: Install MongoDB, ensure it's running
- For Atlas: Update connection string, allow IP in firewall

## 📦 Build for Production

### Frontend
```bash
npm run build
# Creates optimized dist/ folder
```

### Backend
```bash
cd server
npm start
# Runs without hot-reload
```

## 📚 Additional Resources

- [React Docs](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [MongoDB Documentation](https://docs.mongodb.com)
- [Express.js Guide](https://expressjs.com)
- [Framer Motion](https://www.framer.com/motion)

## ✨ You're All Set!

Your countdown timer is ready to use with full database integration, beautiful design, and multiple pages. Start tracking your productivity! 🎯

Need help? Check the troubleshooting section or review the backend README at `server/README.md`.
