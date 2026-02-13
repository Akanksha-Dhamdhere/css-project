import React, { useState } from 'react'
import { motion } from 'framer-motion'
import Home from './pages/Home'
import History from './pages/History'
import Stats from './pages/Stats'
import { FaHome, FaHistory, FaChartBar, FaCog } from 'react-icons/fa'

export default function App() {
  const [currentPage, setCurrentPage] = useState('home')

  const renderPage = () => {
    switch (currentPage) {
      case 'history':
        return <History />
      case 'stats':
        return <Stats />
      case 'home':
      default:
        return <Home />
    }
  }

  return (
    <div className="app-container">
      {/* Header */}
      <motion.header className="app-header" initial={{ y: -50, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
        <div className="header-content">
          <motion.div className="logo" whileHover={{ scale: 1.1 }}>
            <h1>⏱️ Timer Pro</h1>
          </motion.div>
          <p className="tagline">Stay focused. Track progress. Achieve goals.</p>
        </div>
      </motion.header>

      {/* Main Content */}
      <motion.main className="app-main" key={currentPage} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
        {renderPage()}
      </motion.main>

      {/* Navigation Footer */}
      <motion.nav className="app-nav" initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
        <motion.button className={`nav-btn ${currentPage === 'home' ? 'active' : ''}`} onClick={() => setCurrentPage('home')} whileTap={{ scale: 0.95 }}>
          <FaHome />
          <span>Timer</span>
        </motion.button>
        <motion.button className={`nav-btn ${currentPage === 'history' ? 'active' : ''}`} onClick={() => setCurrentPage('history')} whileTap={{ scale: 0.95 }}>
          <FaHistory />
          <span>History</span>
        </motion.button>
        <motion.button className={`nav-btn ${currentPage === 'stats' ? 'active' : ''}`} onClick={() => setCurrentPage('stats')} whileTap={{ scale: 0.95 }}>
          <FaChartBar />
          <span>Stats</span>
        </motion.button>
      </motion.nav>
    </div>
  )
}
