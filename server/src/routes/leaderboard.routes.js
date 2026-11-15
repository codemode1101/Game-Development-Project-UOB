const express = require('express');
const router = express.Router();
const leaderboardCtrl = require('../controllers/leaderboard.ctrl');

// Public leaderboard endpoint
router.get('/', leaderboardCtrl.getLeaderboard);

module.exports = router;
