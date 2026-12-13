const express = require('express');
const router = express.Router();
const authenticateToken = require('../middlewares/authMiddleware');
const authorizeRoles = require('../middlewares/roleMiddleware');
const auditController = require('../controllers/auditController');

router.get('/stats', authenticateToken, authorizeRoles('manager', 'bendahara'), auditController.getDashboardStats);
router.get('/audit-logs', authenticateToken, authorizeRoles('manager'), auditController.getAuditLogs);

module.exports = router;