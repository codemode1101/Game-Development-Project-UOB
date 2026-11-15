const express = require('express');
const router = express.Router();
const authCtrl = require('../controllers/auth.ctrl');
const { requireAuth } = require('../middleware/auth');
const { authLimiter } = require('../middleware/rateLimit');

// Public auth endpoints with rate limiting
router.post('/register', authLimiter, authCtrl.register);
router.post('/login', authLimiter, authCtrl.login);
router.post('/guest', authLimiter, authCtrl.guestLogin);

// Protected endpoints
router.post('/logout', requireAuth, authCtrl.logout);
router.get('/me', requireAuth, authCtrl.getMe);

module.exports = router;
