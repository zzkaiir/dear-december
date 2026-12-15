
const express = require('express');
const router = express.Router();

const {
    getCurrencyConverter,
    convert
} = require('../controllers/currencyController');

// Display currency converter
router.get('/', getCurrencyConverter);

// Convert currency
router.post('/convert', convert);

module.exports = router;
