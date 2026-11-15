const Score = require('../models/Score');
const User = require('../models/User');

class ScoreService {
  /**
   * Persists a finished game score and updates the user's lifetime stats.
   */
  async recordScore({ userId, username, points, level, accuracy, roundsCompleted, maxStreak, gameId }) {
    const scoreRecord = await Score.create({
      userId,
      username,
      points,
      level,
      accuracy,
      roundsCompleted,
      maxStreak,
      gameId,
      playedAt: new Date(),
    });

    // Update user summary statistics
    const user = await User.findById(userId);
    if (user) {
      user.gamesPlayed = (user.gamesPlayed || 0) + 1;
      user.totalScore = (user.totalScore || 0) + points;
      if (points > (user.bestScore || 0)) {
        user.bestScore = points;
      }
      if (maxStreak > (user.highestStreak || 0)) {
        user.highestStreak = maxStreak;
      }
      await user.save();
    }

    return scoreRecord;
  }

  /**
   * Retrieves the top leaderboard entries.
   * Can group by user to show each player's single highest personal best.
   */
  async getLeaderboard(limit = 10) {
    // Aggregate by user so players see highest single run per user
    const topScores = await Score.aggregate([
      { $sort: { points: -1, playedAt: -1 } },
      {
        $group: {
          _id: '$userId',
          username: { $first: '$username' },
          points: { $first: '$points' },
          level: { $first: '$level' },
          accuracy: { $first: '$accuracy' },
          maxStreak: { $first: '$maxStreak' },
          playedAt: { $first: '$playedAt' },
        },
      },
      { $sort: { points: -1, playedAt: 1 } },
      { $limit: limit },
    ]);

    // Format with 1-based ranks
    return topScores.map((entry, index) => ({
      rank: index + 1,
      userId: entry._id,
      username: entry.username,
      points: entry.points,
      level: entry.level,
      accuracy: Math.round(entry.accuracy),
      maxStreak: entry.maxStreak,
      playedAt: entry.playedAt,
    }));
  }

  /**
   * Retrieves past games history for a specific player.
   */
  async getUserHistory(userId, limit = 20) {
    const history = await Score.find({ userId })
      .sort({ playedAt: -1 })
      .limit(limit)
      .lean();

    return history.map((item) => ({
      id: item._id,
      points: item.points,
      level: item.level,
      accuracy: item.accuracy,
      roundsCompleted: item.roundsCompleted,
      maxStreak: item.maxStreak,
      playedAt: item.playedAt,
    }));
  }
}

module.exports = new ScoreService();
