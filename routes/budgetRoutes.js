
const express = require('express');
const router = express.Router();

const {
    getBudget,
    updateBudget
} = require('../controllers/budgetController');

// Get current budget and expenses
router.get('/', getBudget);

// Update total budget
router.put('/', updateBudget);
router.post('/', updateBudget);

module.exports = router;
