const express = require('express');
const router = express.Router();
const { requireAuth, requireAdmin } = require('../middleware/auth');
const adminCtrl = require('../controllers/admin.ctrl');

// All admin routes enforce Authentication + Administrator Role (RBAC)
router.use(requireAuth, requireAdmin);

// System telemetry and aggregates
router.get('/stats', adminCtrl.getSystemStats);

// User administration & audit table
router.get('/users', adminCtrl.getUsers);
router.patch('/users/:id/role', adminCtrl.updateUserRole);

// Maintenance utilities
router.post('/cache/clear', adminCtrl.clearFishCache);

module.exports = router;
