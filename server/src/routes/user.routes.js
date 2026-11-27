const express = require('express');
const router = express.Router();
const userCtrl = require('../controllers/user.ctrl');
const { requireAuth } = require('../middleware/auth');

router.use(requireAuth);

router.get('/me/history', userCtrl.getHistory);
router.get('/me/profile', userCtrl.getProfile);
router.patch('/me/avatar', userCtrl.updateAvatar);

module.exports = router;
