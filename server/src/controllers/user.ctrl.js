const scoreService = require('../services/score.service');
const User = require('../models/User');

// GET /api/users/me/history
const getHistory = async (req, res, next) => {
  try {
    const limit = parseInt(req.query.limit, 10) || 20;
    const history = await scoreService.getUserHistory(req.user.id, limit);

    res.json({
      success: true,
      count: history.length,
      history,
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/users/me/profile
const getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).select('-passwordHash');
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    const history = await scoreService.getUserHistory(req.user.id, 5);

    res.json({
      success: true,
      user,
      recentGames: history,
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getHistory,
  getProfile,
};
