const express = require('express');
const router = express.Router();
const { requireAuth, requireAdmin } = require('../middleware/auth');
const adminCtrl = require('../controllers/admin.ctrl');
const musicCtrl = require('../controllers/music.ctrl');

// All admin routes enforce Authentication + Administrator Role (RBAC)
router.use(requireAuth, requireAdmin);

// System telemetry and aggregates
router.get('/stats', adminCtrl.getSystemStats);

// User administration & audit table
router.get('/users', adminCtrl.getUsers);
router.patch('/users/:id/role', adminCtrl.updateUserRole);

// Maintenance utilities
router.post('/cache/clear', adminCtrl.clearFishCache);

// Global BGM music management
router.get('/music', musicCtrl.listTracks);
router.post('/music', musicCtrl.uploadTrack);
router.patch('/music/:id/activate', musicCtrl.activateTrack);
router.delete('/music/:id', musicCtrl.deleteTrack);

module.exports = router;
