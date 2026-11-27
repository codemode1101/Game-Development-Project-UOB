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

// PATCH /api/users/me/avatar
const updateAvatar = async (req, res, next) => {
  try {
    const { avatar } = req.body;
    if (typeof avatar !== 'string') {
      return res.status(400).json({
        success: false,
        message: 'Invalid avatar data format',
      });
    }

    // Protect database against oversized payloads (limit to 3MB)
    if (avatar.length > 3 * 1024 * 1024) {
      return res.status(400).json({
        success: false,
        message: 'Avatar image payload exceeds 3MB limit. Please choose a smaller image.',
      });
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.user.id,
      { avatar },
      { new: true }
    ).select('-passwordHash');

    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    res.json({
      success: true,
      message: 'Profile avatar updated successfully',
      user: updatedUser,
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getHistory,
  getProfile,
  updateAvatar,
};
