const rateLimit = require('express-rate-limit');

// Rate limiter for authentication routes (prevent brute force password guessing)
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 50, // limit each IP to 50 requests per windowMs
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many authentication attempts from this IP, please try again after 15 minutes',
  },
});

// General game play limiter (prevent rapid automated spam submissions)
const gameLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 120, // limit each IP to 120 game actions per minute
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many game actions. Please slow down.',
  },
});

module.exports = { authLimiter, gameLimiter };
