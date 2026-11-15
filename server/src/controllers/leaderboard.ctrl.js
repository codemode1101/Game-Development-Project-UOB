const scoreService = require('../services/score.service');

// GET /api/leaderboard
const getLeaderboard = async (req, res, next) => {
  try {
    const limit = parseInt(req.query.limit, 10) || 10;
    const leaderboard = await scoreService.getLeaderboard(limit);

    res.json({
      success: true,
      count: leaderboard.length,
      leaderboard,
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { getLeaderboard };
