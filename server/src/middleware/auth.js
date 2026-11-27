const jwt = require('jsonwebtoken');
const config = require('../config/env');

/**
 * Authentication Middleware:
 * Inspects httpOnly cookie 'token' (blocking XSS script access),
 * with fallback to 'Authorization: Bearer <token>' header for API interoperability.
 */
const requireAuth = (req, res, next) => {
  let token = null;

  if (req.cookies && req.cookies.token) {
    token = req.cookies.token;
  } else if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Access denied: No authentication token provided',
    });
  }

  try {
    const decoded = jwt.verify(token, config.jwtSecret);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired authentication session. Please log in again.',
    });
  }
};

/**
 * Optional Auth Middleware:
 * Attaches user to request if token is present, but doesn't block unauthenticated access.
 */
const optionalAuth = (req, res, next) => {
  let token = null;
  if (req.cookies && req.cookies.token) {
    token = req.cookies.token;
  } else if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (token) {
    try {
      req.user = jwt.verify(token, config.jwtSecret);
    } catch (err) {
      // Ignore invalid token for optional auth
      req.user = null;
    }
  }
  next();
};

/**
 * Role-Based Access Control (RBAC) Middleware:
 * Verifies that the authenticated user possesses the 'admin' role.
 * Must be mounted AFTER requireAuth.
 */
const requireAdmin = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      message: 'Access denied: Authentication required',
    });
  }

  if (req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'Access forbidden: Administrator privileges required',
    });
  }

  next();
};

module.exports = { requireAuth, optionalAuth, requireAdmin };
