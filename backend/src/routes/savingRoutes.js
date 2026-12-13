const express = require('express');
const router = express.Router();
const authenticateToken = require('../middlewares/authMiddleware');
const authorizeRoles = require('../middlewares/roleMiddleware');
const savingsController = require('../controllers/savingsController');

router.get('/', authenticateToken, savingsController.getSavings);
router.post('/', authenticateToken, authorizeRoles('bendahara'), savingsController.recordSaving);

module.exports = router;