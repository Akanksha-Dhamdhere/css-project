import express from 'express'
import Timer from '../models/Timer.js'

const router = express.Router()

// Create a new timer
router.post('/', async (req, res) => {
  try {
    const { name, duration, category, notes, userId } = req.body

    if (!name || !duration) {
      return res.status(400).json({ error: 'Name and duration are required' })
    }

    const timer = new Timer({
      name,
      duration,
      category,
      notes,
      userId,
    })

    await timer.save()
    res.status(201).json({ message: 'Timer created successfully', timer })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get all timers
router.get('/', async (req, res) => {
  try {
    const timers = await Timer.find().sort({ createdAt: -1 })
    res.json(timers)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get a single timer by ID
router.get('/:id', async (req, res) => {
  try {
    const timer = await Timer.findById(req.params.id)
    if (!timer) {
      return res.status(404).json({ error: 'Timer not found' })
    }
    res.json(timer)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Update a timer
router.put('/:id', async (req, res) => {
  try {
    const { name, duration, category, status, completedAt, notes } = req.body

    const timer = await Timer.findByIdAndUpdate(
      req.params.id,
      { name, duration, category, status, completedAt, notes },
      { new: true, runValidators: true }
    )

    if (!timer) {
      return res.status(404).json({ error: 'Timer not found' })
    }

    res.json({ message: 'Timer updated successfully', timer })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Delete a timer
router.delete('/:id', async (req, res) => {
  try {
    const timer = await Timer.findByIdAndDelete(req.params.id)

    if (!timer) {
      return res.status(404).json({ error: 'Timer not found' })
    }

    res.json({ message: 'Timer deleted successfully' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get timer statistics
router.get('/stats/overview', async (req, res) => {
  try {
    const total = await Timer.countDocuments()
    const completed = await Timer.countDocuments({ status: 'completed' })
    const totalDuration = await Timer.aggregate([
      { $group: { _id: null, total: { $sum: '$duration' } } },
    ])

    res.json({
      total,
      completed,
      completionRate: total > 0 ? ((completed / total) * 100).toFixed(2) + '%' : '0%',
      totalDurationSeconds: totalDuration[0]?.total || 0,
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router
