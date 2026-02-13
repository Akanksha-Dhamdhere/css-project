import React, { useState } from 'react'
import { motion } from 'framer-motion'
import Countdown from '../components/Countdown'
import { timerAPI } from '../services/api'

export default function Home() {
  const [saveStatus, setSaveStatus] = useState(null)
  const [timerName, setTimerName] = useState('')
  const [timerCategory, setTimerCategory] = useState('other')

  const handleSaveTimer = async (timerData) => {
    try {
      setSaveStatus('saving')
      await timerAPI.createTimer({
        ...timerData,
        name: timerName || 'Unnamed Timer',
        category: timerCategory,
      })
      setSaveStatus('success')
      setTimerName('')
      setTimeout(() => setSaveStatus(null), 2000)
    } catch (error) {
      console.error('Error saving timer:', error)
      setSaveStatus('error')
      setTimeout(() => setSaveStatus(null), 2000)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="page home-page"
    >
      <div className="page-content">
        <Countdown onSave={handleSaveTimer} />

        <motion.div
          className="save-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h3>💾 Save Timer Session</h3>
          <div className="save-form">
            <input
              type="text"
              placeholder="Timer name (optional)"
              value={timerName}
              onChange={(e) => setTimerName(e.target.value)}
              className="save-input"
            />
            <select
              value={timerCategory}
              onChange={(e) => setTimerCategory(e.target.value)}
              className="save-select"
            >
              <option value="work">Work</option>
              <option value="study">Study</option>
              <option value="exercise">Exercise</option>
              <option value="meditation">Meditation</option>
              <option value="break">Break</option>
              <option value="other">Other</option>
            </select>
            <button
              className="btn-primary save-btn"
              onClick={() => handleSaveTimer({ duration: 1500 })}
            >
              Save to Database
            </button>
          </div>

          {saveStatus === 'success' && (
            <motion.p className="status-msg success" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              ✅ Timer saved successfully!
            </motion.p>
          )}
          {saveStatus === 'error' && (
            <motion.p className="status-msg error" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              ❌ Failed to save timer
            </motion.p>
          )}
        </motion.div>
      </div>
    </motion.div>
  )
}
