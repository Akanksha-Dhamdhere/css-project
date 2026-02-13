import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FaTrash, FaCheck, FaClock } from 'react-icons/fa'
import { timerAPI } from '../services/api'

export default function History() {
  const [timers, setTimers] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    fetchTimers()
  }, [])

  const fetchTimers = async () => {
    try {
      setLoading(true)
      const response = await timerAPI.getAllTimers()
      setTimers(response.data || [])
    } catch (error) {
      console.error('Error fetching timers:', error)
    } finally {
      setLoading(false)
    }
  }

  const deleteTimer = async (id) => {
    try {
      await timerAPI.deleteTimer(id)
      setTimers(timers.filter((t) => t._id !== id))
    } catch (error) {
      console.error('Error deleting timer:', error)
    }
  }

  const markComplete = async (id) => {
    try {
      await timerAPI.updateTimer(id, {
        status: 'completed',
        completedAt: new Date(),
      })
      fetchTimers()
    } catch (error) {
      console.error('Error updating timer:', error)
    }
  }

  const filteredTimers = timers.filter((timer) => {
    if (filter === 'completed') return timer.status === 'completed'
    if (filter === 'pending') return timer.status === 'pending'
    return true
  })

  const formatSeconds = (seconds) => {
    const h = Math.floor(seconds / 3600)
    const m = Math.floor((seconds % 3600) / 60)
    const s = seconds % 60
    const pad = (n) => String(n).padStart(2, '0')
    return `${pad(h)}:${pad(m)}:${pad(s)}`
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="page history-page"
    >
      <div className="page-content">
        <motion.div className="page-header" initial={{ y: -20 }} animate={{ y: 0 }}>
          <h1>📜 Timer History</h1>
          <p>View and manage all your saved timers</p>
        </motion.div>

        <div className="filter-controls">
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All ({timers.length})
          </button>
          <button
            className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
            onClick={() => setFilter('completed')}
          >
            Completed ({timers.filter((t) => t.status === 'completed').length})
          </button>
          <button
            className={`filter-btn ${filter === 'pending' ? 'active' : ''}`}
            onClick={() => setFilter('pending')}
          >
            Pending ({timers.filter((t) => t.status === 'pending').length})
          </button>
          <button className="btn-primary refresh-btn" onClick={fetchTimers}>
            🔄 Refresh
          </button>
        </div>

        {loading ? (
          <div className="loading">Loading timers...</div>
        ) : filteredTimers.length === 0 ? (
          <motion.div className="empty-state" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <p>No timers found. Start by creating one!</p>
          </motion.div>
        ) : (
          <motion.div className="timers-grid" layout>
            {filteredTimers.map((timer, idx) => (
              <motion.div
                key={timer._id}
                className="timer-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                layout
              >
                <div className="timer-header">
                  <h3>{timer.name}</h3>
                  <span className={`badge ${timer.status}`}>{timer.status}</span>
                </div>

                <div className="timer-details">
                  <p>
                    <FaClock /> Duration: <strong>{formatSeconds(timer.duration)}</strong>
                  </p>
                  <p>Category: <strong>{timer.category}</strong></p>
                  {timer.notes && <p>Notes: <strong>{timer.notes}</strong></p>}
                  {timer.completedAt && (
                    <p>Completed: <strong>{new Date(timer.completedAt).toLocaleDateString()}</strong></p>
                  )}
                </div>

                <div className="timer-actions">
                  {timer.status !== 'completed' && (
                    <motion.button
                      className="btn-success"
                      onClick={() => markComplete(timer._id)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <FaCheck />
                    </motion.button>
                  )}
                  <motion.button
                    className="btn-danger"
                    onClick={() => deleteTimer(timer._id)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <FaTrash />
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}
