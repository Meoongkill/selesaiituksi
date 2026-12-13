const express = require('express');
const router = express.Router();
const authenticateToken = require('../middlewares/authMiddleware');
const authorizeRoles = require('../middlewares/roleMiddleware');
const loanController = require('../controllers/loanController');

router.get('/', authenticateToken, loanController.getLoans);
router.post('/apply', authenticateToken, authorizeRoles('anggota'), loanController.applyLoan);
router.patch('/:id/status', authenticateToken, authorizeRoles('ao', 'bendahara', 'manager'), loanController.updateLoanStatus);

module.exports = router;