
const express = require('express');
const router = express.Router();

const controller = require('../controllers/giftApiController');

// Get all gifts
router.get('/', controller.getAllGifts);

// Get a single gift by ID
router.get('/:id', controller.getGiftById);

// Create a new gift
router.post('/', controller.createGift);

// Update a gift by ID
router.put('/:id', controller.updateGift);

// Delete a gift by ID
router.delete('/:id', controller.deleteGift);

// Handle API errors in JSON format
router.use((error, req, res, next) => {
    console.error(error.message);

    if (error.name === 'ValidationError' || error.name === 'CastError') {
        return res.status(400).json({
            error: error.message
        });
    }

    res.status(500).json({
        error: 'Could not process gifts'
    });
});

module.exports = router;
