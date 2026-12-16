
const express = require('express');
const router = express.Router();

const { updateBudget } = require('../controllers/budgetController');

// Update budget from Gift Planner
router.post('/', updateBudget);

module.exports = router;
