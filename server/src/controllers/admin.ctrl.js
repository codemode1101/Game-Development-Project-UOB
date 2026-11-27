const User = require('../models/User');
const Game = require('../models/Game');
const Score = require('../models/Score');
const fishService = require('../services/fish.service');

/**
 * Admin Controller:
 * Provides privileged endpoints for telemetry, auditing, and platform management.
 */

// GET /api/admin/stats
const getSystemStats = async (req, res, next) => {
  try {
    const [totalUsers, totalAdmins, totalGames, totalScores] = await Promise.all([
      User.countDocuments({ isGuest: false }),
      User.countDocuments({ role: 'admin' }),
      Game.countDocuments(),
      Score.countDocuments(),
    ]);

    const activeGames = await Game.countDocuments({ status: 'in_progress' });
    const completedGames = await Game.countDocuments({ status: 'completed' });

    // Calculate system-wide average score
    const scoreAgg = await Score.aggregate([
      { $group: { _id: null, avgScore: { $avg: '$points' }, maxScore: { $max: '$points' } } },
    ]);

    const avgScore = scoreAgg.length > 0 ? Math.round(scoreAgg[0].avgScore) : 0;
    const maxScore = scoreAgg.length > 0 ? scoreAgg[0].maxScore : 0;

    res.status(200).json({
      success: true,
      stats: {
        totalUsers,
        totalAdmins,
        totalGames,
        activeGames,
        completedGames,
        totalScores,
        avgScore,
        maxScore,
        serverUptimeSeconds: Math.floor(process.uptime()),
        memoryUsageMb: Math.round(process.memoryUsage().heapUsed / 1024 / 1024),
        nodeVersion: process.version,
        timestamp: new Date().toISOString(),
      },
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/admin/users
const getUsers = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 20;
    const skip = (page - 1) * limit;

    const [users, total] = await Promise.all([
      User.find()
        .select('-passwordHash')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      User.countDocuments(),
    ]);

    res.status(200).json({
      success: true,
      users,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (err) {
    next(err);
  }
};

// PATCH /api/admin/users/:id/role
const updateUserRole = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { role } = req.body;

    if (!['user', 'admin'].includes(role)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid role specified. Allowed values: user, admin',
      });
    }

    const user = await User.findByIdAndUpdate(id, { role }, { new: true }).select('-passwordHash');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    res.status(200).json({
      success: true,
      message: `User role successfully updated to ${role}`,
      user,
    });
  } catch (err) {
    next(err);
  }
};

// POST /api/admin/cache/clear
const clearFishCache = async (req, res, next) => {
  try {
    // Adapter cache reset
    if (fishService.clearCache && typeof fishService.clearCache === 'function') {
      fishService.clearCache();
    }

    res.status(200).json({
      success: true,
      message: 'Fish Game puzzle cache cleared successfully',
      clearedAt: new Date().toISOString(),
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getSystemStats,
  getUsers,
  updateUserRole,
  clearFishCache,
};
