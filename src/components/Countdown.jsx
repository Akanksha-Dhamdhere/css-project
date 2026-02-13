import React, { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FaPlay, FaPause, FaSync, FaVolumeUp, FaVolumeMute } from 'react-icons/fa'

function format(ms) {
  if (ms <= 0) return '00:00:00'
  const totalSeconds = Math.floor(ms / 1000)
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60
  const pad = (n) => String(n).padStart(2, '0')
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`
}

const PRESETS = [
  { label: '5m', h: 0, m: 5, s: 0 },
  { label: '15m', h: 0, m: 15, s: 0 },
  { label: '25m', h: 0, m: 25, s: 0 },
  { label: '45m', h: 0, m: 45, s: 0 },
  { label: '1h', h: 1, m: 0, s: 0 },
]

const playNotificationSound = () => {
  const audioContext = new (window.AudioContext || window.webkitAudioContext)()
  const freq = 800
  const duration = 0.5
  const gain = audioContext.createGain()
  const osc = audioContext.createOscillator()
  osc.connect(gain)
  gain.connect(audioContext.destination)
  osc.frequency.value = freq
  gain.gain.setValueAtTime(0.3, audioContext.currentTime)
  gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration)
  osc.start(audioContext.currentTime)
  osc.stop(audioContext.currentTime + duration)
}

export default function Countdown({ onSave }) {
  const [hours, setHours] = useState(0)
  const [minutes, setMinutes] = useState(25)
  const [seconds, setSeconds] = useState(0)
  const [running, setRunning] = useState(false)
  const [remaining, setRemaining] = useState(0)
  const [muted, setMuted] = useState(false)
  const [completed, setCompleted] = useState(false)
  const initialRef = useRef(0)
  const endRef = useRef(null)
  const rafRef = useRef(null)

  useEffect(() => {
    return () => {
      if (rafRef.current) clearInterval(rafRef.current)
    }
  }, [])

  function totalMs() {
    return ((Number(hours) * 3600 + Number(minutes) * 60 + Number(seconds)) * 1000) || 0
  }

  function start() {
    const t = totalMs()
    if (t <= 0) return
    setCompleted(false)
    initialRef.current = t
    const now = Date.now()
    endRef.current = now + t
    setRemaining(t)
    setRunning(true)
    if (rafRef.current) clearInterval(rafRef.current)
    rafRef.current = setInterval(() => {
      const rem = Math.max(0, endRef.current - Date.now())
      setRemaining(rem)
      if (rem === 0) {
        clearInterval(rafRef.current)
        rafRef.current = null
        setRunning(false)
        setCompleted(true)
        if (!muted) playNotificationSound()
      }
    }, 200)
  }

  function pause() {
    if (!running) return
    if (rafRef.current) clearInterval(rafRef.current)
    rafRef.current = null
    setRunning(false)
    const rem = Math.max(0, endRef.current - Date.now())
    setRemaining(rem)
  }

  function reset() {
    if (rafRef.current) clearInterval(rafRef.current)
    rafRef.current = null
    setRunning(false)
    setCompleted(false)
    const t = totalMs()
    setRemaining(t)
    initialRef.current = t
    endRef.current = null
  }

  function applyPreset(h, m, s) {
    setHours(h)
    setMinutes(m)
    setSeconds(s)
    reset()
  }

  const percent = initialRef.current > 0 ? Math.min(100, (1 - remaining / initialRef.current) * 100) : 0
  const displayTime = format(remaining || totalMs())

  return (
    <motion.div 
      className="countdown"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="presets">
        {PRESETS.map((preset) => (
          <motion.button
            key={preset.label}
            className="preset-btn"
            onClick={() => applyPreset(preset.h, preset.m, preset.s)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {preset.label}
          </motion.button>
        ))}
      </div>

      <div className="controls">
        <div className="control-group">
          <label>Hours</label>
          <motion.input
            type="number"
            min="0"
            value={hours}
            onChange={(e) => setHours(e.target.value)}
            disabled={running}
            whileFocus={{ scale: 1.05 }}
          />
        </div>
        <div className="control-group">
          <label>Minutes</label>
          <motion.input
            type="number"
            min="0"
            max="59"
            value={minutes}
            onChange={(e) => setMinutes(e.target.value)}
            disabled={running}
            whileFocus={{ scale: 1.05 }}
          />
        </div>
        <div className="control-group">
          <label>Seconds</label>
          <motion.input
            type="number"
            min="0"
            max="59"
            value={seconds}
            onChange={(e) => setSeconds(e.target.value)}
            disabled={running}
            whileFocus={{ scale: 1.05 }}
          />
        </div>
      </div>

      <div className="display">
        {running && <p className="status pulsing">⏱️ Running...</p>}
        {completed && <p className="status">✅ Completed!</p>}
        {!running && !completed && <p className="status">Ready</p>}
        
        <motion.div 
          className="time"
          key={displayTime}
          animate={{ scale: running ? [1, 1.05, 1] : 1 }}
          transition={{ duration: running ? 0.5 : 0 }}
        >
          {displayTime}
        </motion.div>

        <div className="progress">
          <motion.div
            className="bar"
            initial={{ width: 0 }}
            animate={{ width: `${percent}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
        <p className="progress-text">{Math.round(percent)}% Complete</p>
      </div>

      {completed && (
        <motion.div
          className="complete-message"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          <p>🎉 Timer Complete! Great Job! 🎉</p>
        </motion.div>
      )}

      <div className="actions">
        <motion.button
          className="btn-primary"
          onClick={!running ? start : pause}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {!running ? <FaPlay /> : <FaPause />}
          {!running ? 'Start' : 'Pause'}
        </motion.button>
        <motion.button
          className="btn-secondary"
          onClick={reset}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <FaSync />
          Reset
        </motion.button>
        <motion.button
          className="btn-danger"
          onClick={() => setMuted(!muted)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          title={muted ? 'Unmute' : 'Mute'}
        >
          {muted ? <FaVolumeMute /> : <FaVolumeUp />}
        </motion.button>
      </div>
    </motion.div>
  )
}
