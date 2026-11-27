const jwt = require('jsonwebtoken');
const User = require('../models/User');
const config = require('../config/env');

const generateTokenAndSetCookie = (res, user) => {
  const token = jwt.sign(
    {
      id: user._id,
      username: user.username,
      email: user.email,
      role: user.role || 'user',
      isGuest: !!user.isGuest,
    },
    config.jwtSecret,
    { expiresIn: config.jwtExpiresIn }
  );

  // Set httpOnly cookie to prevent client-side JS theft (XSS defense)
  res.cookie('token', token, {
    httpOnly: true,
    secure: config.nodeEnv === 'production',
    sameSite: config.nodeEnv === 'production' ? 'none' : 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  });

  return token;
};

// POST /api/auth/register
const register = async (req, res, next) => {
  try {
    const { username, email, password, adminCode } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Username, email, and password are all required',
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 6 characters long',
      });
    }

    const existingUser = await User.findOne({
      $or: [{ email: email.toLowerCase() }, { username }],
    });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'Username or email already in use',
      });
    }

    const passwordHash = await User.hashPassword(password);
    const role = adminCode && adminCode === config.adminSecretCode ? 'admin' : 'user';

    const user = await User.create({
      username,
      email: email.toLowerCase(),
      passwordHash,
      role,
    });

    const token = generateTokenAndSetCookie(res, user);

    res.status(201).json({
      success: true,
      message: 'Account registered successfully',
      token, // Also return token in body for API clients that do not support cookies
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role || 'user',
        avatar: user.avatar || '',
        bestScore: user.bestScore,
        gamesPlayed: user.gamesPlayed,
        isGuest: false,
      },
    });
  } catch (err) {
    next(err);
  }
};

// POST /api/auth/login
const login = async (req, res, next) => {
  try {
    const { usernameOrEmail, password } = req.body;

    if (!usernameOrEmail || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide both username/email and password',
      });
    }

    const user = await User.findOne({
      $or: [
        { email: usernameOrEmail.toLowerCase() },
        { username: usernameOrEmail },
      ],
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials',
      });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials',
      });
    }

    const token = generateTokenAndSetCookie(res, user);

    res.json({
      success: true,
      message: 'Logged in successfully',
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role || 'user',
        avatar: user.avatar || '',
        bestScore: user.bestScore,
        gamesPlayed: user.gamesPlayed,
        highestStreak: user.highestStreak,
        isGuest: user.isGuest,
      },
    });
  } catch (err) {
    next(err);
  }
};

// POST /api/auth/guest
const guestLogin = async (req, res, next) => {
  try {
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const guestUsername = `Guest_${randomSuffix}`;
    const guestEmail = `guest_${randomSuffix}_${Date.now()}@hearthunter.game`;
    const randomPassword = Math.random().toString(36).slice(-8);
    const passwordHash = await User.hashPassword(randomPassword);

    const guestUser = await User.create({
      username: guestUsername,
      email: guestEmail,
      passwordHash,
      isGuest: true,
    });

    const token = generateTokenAndSetCookie(res, guestUser);

    res.status(201).json({
      success: true,
      message: 'Guest session initialized',
      token,
      user: {
        id: guestUser._id,
        username: guestUser.username,
        email: guestUser.email,
        bestScore: 0,
        gamesPlayed: 0,
        isGuest: true,
      },
    });
  } catch (err) {
    next(err);
  }
};

// POST /api/auth/logout
const logout = async (req, res) => {
  res.clearCookie('token', {
    httpOnly: true,
    secure: config.nodeEnv === 'production',
    sameSite: config.nodeEnv === 'production' ? 'none' : 'lax',
  });

  res.json({
    success: true,
    message: 'Logged out successfully',
  });
};

// GET /api/auth/me
const getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).select('-passwordHash');
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    res.json({
      success: true,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role || 'user',
        avatar: user.avatar || '',
        bestScore: user.bestScore,
        totalScore: user.totalScore,
        gamesPlayed: user.gamesPlayed,
        highestStreak: user.highestStreak,
        isGuest: user.isGuest,
        createdAt: user.createdAt,
      },
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  register,
  login,
  guestLogin,
  logout,
  getMe,
};
