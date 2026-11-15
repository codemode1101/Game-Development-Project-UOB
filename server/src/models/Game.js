const mongoose = require('mongoose');

const roundSchema = new mongoose.Schema({
  roundNumber: {
    type: Number,
    required: true,
  },
  imageUrl: {
    type: String,
    required: true,
  },
  // Solution is stored on the server and NEVER exposed to client while active
  solution: {
    type: Number,
    required: true,
  },
  carrots: {
    type: Number,
    default: 0,
  },
  timeAllowed: {
    type: Number,
    default: 30,
  },
  startedAt: {
    type: Date,
    default: Date.now,
  },
  expiresAt: {
    type: Date,
    required: true,
  },
  answered: {
    type: Boolean,
    default: false,
  },
  userAnswer: {
    type: Number,
    default: null,
  },
  isCorrect: {
    type: Boolean,
    default: null,
  },
  timeTaken: {
    type: Number,
    default: null,
  },
  pointsAwarded: {
    type: Number,
    default: 0,
  },
  hintUsed: {
    type: Boolean,
    default: false,
  },
  eliminatedDigits: {
    type: [Number],
    default: [],
  },
});

const gameSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    username: {
      type: String,
      required: true,
    },
    level: {
      type: Number,
      default: 1,
      min: 1,
      max: 3,
    },
    status: {
      type: String,
      enum: ['active', 'completed', 'abandoned'],
      default: 'active',
    },
    currentRoundNumber: {
      type: Number,
      default: 1,
    },
    maxRounds: {
      type: Number,
      default: 10,
    },
    score: {
      type: Number,
      default: 0,
    },
    lives: {
      type: Number,
      default: 3,
      min: 0,
    },
    streak: {
      type: Number,
      default: 0,
    },
    maxStreak: {
      type: Number,
      default: 0,
    },
    correctAnswers: {
      type: Number,
      default: 0,
    },
    rounds: [roundSchema],
    startedAt: {
      type: Date,
      default: Date.now,
    },
    completedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// Method to get sanitized game state safe for client consumption
gameSchema.methods.toClientJSON = function () {
  const currentRound = this.rounds.find((r) => r.roundNumber === this.currentRoundNumber);
  let sanitizedCurrentRound = null;

  if (currentRound) {
    sanitizedCurrentRound = {
      roundNumber: currentRound.roundNumber,
      imageUrl: currentRound.imageUrl,
      timeAllowed: currentRound.timeAllowed,
      expiresAt: currentRound.expiresAt,
      startedAt: currentRound.startedAt,
      answered: currentRound.answered,
      hintUsed: currentRound.hintUsed,
      eliminatedDigits: currentRound.eliminatedDigits,
      // If round has been answered or game completed, solution can be revealed for review
      solution: (currentRound.answered || this.status !== 'active') ? currentRound.solution : undefined,
    };
  }

  return {
    id: this._id,
    userId: this.userId,
    username: this.username,
    level: this.level,
    status: this.status,
    currentRoundNumber: this.currentRoundNumber,
    maxRounds: this.maxRounds,
    score: this.score,
    lives: this.lives,
    streak: this.streak,
    maxStreak: this.maxStreak,
    correctAnswers: this.correctAnswers,
    currentRound: sanitizedCurrentRound,
    startedAt: this.startedAt,
    completedAt: this.completedAt,
  };
};

module.exports = mongoose.model('Game', gameSchema);
