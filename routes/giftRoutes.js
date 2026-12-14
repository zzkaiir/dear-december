const express = require('express');
const router = express.Router();

const {
    getAllGifts,
    getNewGiftForm,
    getGiftById,
    getEditGiftForm,
    createGift,
    updateGift,
    deleteGift
} = require('../controllers/giftController');

// Get all gifts
router.get('/', getAllGifts);

// Open Add Gift form
router.get('/new', getNewGiftForm);

// Open Edit Gift form
router.get('/:id/edit', getEditGiftForm);

// Get one gift
router.get('/:id', getGiftById);

// Create a gift
router.post('/', createGift);

// Update a gift
router.post('/:id/edit', updateGift);
router.put('/:id', updateGift);

// Delete a gift
router.post('/:id/delete', deleteGift);
router.delete('/:id', deleteGift);

module.exports = router;