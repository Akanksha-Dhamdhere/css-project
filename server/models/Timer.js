import mongoose from 'mongoose'

const timerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    duration: {
      type: Number,
      required: true,
      min: 1,
    },
    category: {
      type: String,
      enum: ['work', 'study', 'exercise', 'meditation', 'break', 'other'],
      default: 'other',
    },
    status: {
      type: String,
      enum: ['pending', 'running', 'paused', 'completed'],
      default: 'pending',
    },
    completedAt: {
      type: Date,
    },
    notes: {
      type: String,
      trim: true,
    },
    userId: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
)

export default mongoose.model('Timer', timerSchema)
