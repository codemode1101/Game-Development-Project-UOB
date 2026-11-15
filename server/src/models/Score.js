const mongoose = require('mongoose');

const scoreSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    username: {
      type: String,
      required: true,
      index: true,
    },
    points: {
      type: Number,
      required: true,
      index: -1, // Indexed descending for fast leaderboard queries
    },
    level: {
      type: Number,
      required: true,
      default: 1,
    },
    accuracy: {
      type: Number,
      required: true,
      default: 0,
    },
    roundsCompleted: {
      type: Number,
      required: true,
      default: 0,
    },
    maxStreak: {
      type: Number,
      default: 0,
    },
    gameId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Game',
      required: true,
    },
    playedAt: {
      type: Date,
      default: Date.now,
      index: -1,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Score', scoreSchema);
