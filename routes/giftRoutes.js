
const express = require('express');
const router = express.Router();

const {
    getAllGifts,
    getGiftById,
    createGift,
    updateGift,
    deleteGift
} = require('../controllers/giftController');

// Get all gifts
router.get('/', getAllGifts);

// Get one gift
router.get('/:id', getGiftById);

// Create a gift
router.post('/', createGift);

// Update a gift
router.put('/:id', updateGift);

// Delete a gift
router.delete('/:id', deleteGift);

module.exports = router;
