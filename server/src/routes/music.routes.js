const express = require('express');
const router = express.Router();
const musicCtrl = require('../controllers/music.ctrl');

// Public endpoint so all players fetch the active BGM track
router.get('/active', musicCtrl.getActiveTrack);

module.exports = router;
