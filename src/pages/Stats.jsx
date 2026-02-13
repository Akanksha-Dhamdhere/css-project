import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FaTrophy, FaClock, FaFire, FaChartBar } from 'react-icons/fa'
import { timerAPI } from '../services/api'

export default function Stats() {
  const [stats, setStats] = useState(null)
  const [timers, setTimers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      setLoading(true)
      const [statsRes, timersRes] = await Promise.all([
        timerAPI.getStats(),
        timerAPI.getAllTimers(),
      ])
      setStats(statsRes.data)
      setTimers(timersRes.data || [])
    } catch (error) {
      console.error('Error fetching stats:', error)
    } finally {
      setLoading(false)
    }
  }

  const getCategoryStats = () => {
    const categories = {}
    timers.forEach((timer) => {
      if (!categories[timer.category]) {
        categories[timer.category] = { count: 0, duration: 0 }
      }
      categories[timer.category].count++
      categories[timer.category].duration += timer.duration || 0
    })
    return categories
  }

  const categoryStats = getCategoryStats()

  const formatSeconds = (seconds) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    return `${hours}h ${minutes}m`
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="page stats-page"
    >
      <div className="page-content">
        <motion.div className="page-header" initial={{ y: -20 }} animate={{ y: 0 }}>
          <h1>📊 Analytics & Statistics</h1>
          <p>Track your productivity and progress</p>
        </motion.div>

        {loading ? (
          <div className="loading">Loading statistics...</div>
        ) : stats ? (
          <>
            <motion.div
              className="stats-grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ staggerChildren: 0.1 }}
            >
              <motion.div className="stat-card" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
                <div className="stat-icon trophy">
                  <FaTrophy />
                </div>
                <div className="stat-info">
                  <p className="stat-label">Total Timers</p>
                  <p className="stat-value">{stats.total}</p>
                </div>
              </motion.div>

              <motion.div className="stat-card" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
                <div className="stat-icon success">
                  <FaFire />
                </div>
                <div className="stat-info">
                  <p className="stat-label">Completed</p>
                  <p className="stat-value">{stats.completed}</p>
                </div>
              </motion.div>

              <motion.div className="stat-card" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
                <div className="stat-icon accent">
                  <FaChartBar />
                </div>
                <div className="stat-info">
                  <p className="stat-label">Completion Rate</p>
                  <p className="stat-value">{stats.completionRate}</p>
                </div>
              </motion.div>

              <motion.div className="stat-card" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
                <div className="stat-icon clock">
                  <FaClock />
                </div>
                <div className="stat-info">
                  <p className="stat-label">Total Time Tracked</p>
                  <p className="stat-value">{formatSeconds(stats.totalDurationSeconds)}</p>
                </div>
              </motion.div>
            </motion.div>

            <motion.div className="category-stats" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h2>📈 By Category</h2>
              <div className="category-grid">
                {Object.entries(categoryStats).map(([category, data]) => (
                  <motion.div key={category} className="category-card" whileHover={{ scale: 1.05 }}>
                    <h3 className="capitalize">{category}</h3>
                    <p>
                      <strong>{data.count}</strong> timers
                    </p>
                    <p className="duration">{formatSeconds(data.duration)}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </>
        ) : (
          <div className="empty-state">No statistics available</div>
        )}

        <motion.div className="action-button" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <button className="btn-primary" onClick={fetchData}>
            🔄 Refresh Stats
          </button>
        </motion.div>
      </div>
    </motion.div>
  )
}
