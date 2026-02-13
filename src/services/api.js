import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Timer API endpoints
export const timerAPI = {
  // Create a new timer
  createTimer: (timerData) => api.post('/timers', timerData),

  // Get all timers
  getAllTimers: () => api.get('/timers'),

  // Get a single timer
  getTimer: (id) => api.get(`/timers/${id}`),

  // Update a timer
  updateTimer: (id, timerData) => api.put(`/timers/${id}`, timerData),

  // Delete a timer
  deleteTimer: (id) => api.delete(`/timers/${id}`),

  // Get statistics
  getStats: () => api.get('/timers/stats/overview'),
}

// Health check
export const healthCheck = () => api.get('/health')

export default api
