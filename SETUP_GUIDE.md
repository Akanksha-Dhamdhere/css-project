# 🏗️ Project Architecture & Setup Guide

## Project Structure

```
CSS Project/
├── src/                      # React Frontend
│   ├── components/
│   │   └── Countdown.jsx     # Main countdown component
│   ├── services/
│   │   └── api.js           # API client for backend communication
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # Entry point
│   └── styles.css           # Global styles
├── server/                   # Express Backend
│   ├── models/
│   │   └── Timer.js         # MongoDB Timer model
│   ├── routes/
│   │   └── timers.js        # API endpoints
│   ├── server.js            # Server entry point
│   ├── package.json
│   ├── .env.example
│   └── README.md
├── public/
├── index.html
├── vite.config.js
├── package.json
└── .env.example
```

## 🔌 Technology Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool
- **Framer Motion** - Animations
- **React Icons** - Icon library
- **Axios** - HTTP client
- **React Toastify** - Notifications

### Backend
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM (Object Data Mapper)
- **CORS** - Cross-origin support
- **Dotenv** - Environment variables
- **Bcryptjs** - Password hashing
- **JWT** - Authentication tokens

## 🚀 Complete Setup Instructions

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
1. Download MongoDB Community https://www.mongodb.com/try/download/community
2. Install and run MongoDB
3. By default, it runs on `mongodb://localhost:27017`

**Option B: MongoDB Atlas (Cloud)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account and cluster
3. Get connection string from Atlas
4. Replace MONGO_URI in `server/.env` with your connection string

### Step 4: Configure Environment Variables

**Server (.env file)**
```bash
cp server/.env.example server/.env
# Edit server/.env with your settings
```

**Frontend (.env file - optional)**
```bash
cp .env.example .env
# Edit .env if backend is on different port
```

### Step 5: Run the Application

**Terminal 1 - Start Backend**
```bash
cd server
npm run dev
# Server will run on http://localhost:5000
```

**Terminal 2 - Start Frontend**
```bash
npm run dev
# Frontend will run on http://localhost:3003 (or check terminal output)
```

## 📚 Database Modules & Features

### Installed modules:
✅ **Mongoose** - MongoDB ODM for schema validation  
✅ **Bcryptjs** - Secure password hashing  
✅ **JWT** - Stateless authentication  
✅ **CORS** - Cross-origin requests  
✅ **Axios** - HTTP client  
✅ **Dotenv** - Secure config management  

### Ready-to-Use Features:
- ✅ Create, Read, Update, Delete (CRUD) timer records
- ✅ Timer history and statistics
- ✅ Database persistence
- ✅ Error handling & validation
- ✅ RESTful API architecture

## 🔌 API Integration

The frontend is configured to communicate with the backend via `src/services/api.js`.

### Example Usage in Components:
```javascript
import { timerAPI } from '../services/api'

// Save a timer to database
const saveTimer = async () => {
  try {
    const response = await timerAPI.createTimer({
      name: 'Study Session',
      duration: 1500,
      category: 'study',
      notes: 'Chapter 3'
    })
    console.log('Timer saved:', response.data)
  } catch (error) {
    console.error('Error saving timer:', error)
  }
}
```

## 📊 Available API Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/api/health` | Server health check |
| POST | `/api/timers` | Create new timer |
| GET | `/api/timers` | Get all timers |
| GET | `/api/timers/:id` | Get specific timer |
| PUT | `/api/timers/:id` | Update timer |
| DELETE | `/api/timers/:id` | Delete timer |
| GET | `/api/timers/stats/overview` | Get statistics |

## 🔐 Next Steps for Enhancement

1. **User Authentication**
   - Bcryptjs and JWT are already installed
   - Implement login/signup routes
   - Add user-specific timer storage

2. **Advanced Features**
   - Timer categories and filtering
   - Completed timers analytics
   - Timer templates/presets
   - Email or push notifications

3. **Real-time Updates**
   - Install Socket.io for live updates
   - Sync timers across devices

4. **Deployment**
   - Frontend: Vercel, Netlify, or GitHub Pages
   - Backend: Heroku, AWS, or DigitalOcean
   - Database: MongoDB Atlas (already cloud-ready)

## ✅ Ready to Go!

Your countdown timer project now has:
- ✅ Full-stack setup (React + Express + MongoDB)
- ✅ Database integration ready
- ✅ API client configured
- ✅ All necessary modules installed
- ✅ CRUD operations for timers
- ✅ Production-ready architecture

Start both servers and begin using your countdown timer with database persistence!
