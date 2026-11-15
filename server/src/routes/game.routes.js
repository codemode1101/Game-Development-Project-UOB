const express = require('express');
const router = express.Router();
const gameCtrl = require('../controllers/game.ctrl');
const { requireAuth } = require('../middleware/auth');
const { gameLimiter } = require('../middleware/rateLimit');

// All game endpoints require active user authentication session
router.use(requireAuth);

router.post('/start', gameLimiter, gameCtrl.startGame);
router.get('/round', gameLimiter, gameCtrl.getCurrentRound);
router.post('/answer', gameLimiter, gameCtrl.answerRound);
router.post('/hint', gameLimiter, gameCtrl.useHint);

module.exports = router;
