const express = require('express');
const router = express.Router();

const controller = require('../controllers/wishApiController');

// Get all wishes
router.get('/', controller.getAllWishes);

// Get a single wish by ID
router.get('/:id', controller.getWishById);

// Handle API errors in JSON format
router.use((error, req, res, next) => {

    console.error(error.message);

    res.status(500).json({
        error: 'Could not load wishes'
    });
});

module.exports = router;