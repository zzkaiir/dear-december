
const express = require('express');
const router = express.Router();

const upload = require('../middleware/upload');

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

// Create a gift with an optional image
router.post('/', upload.single('image'), createGift);

// Update a gift with an optional new image
router.post('/:id/edit', upload.single('image'), updateGift);
router.put('/:id', upload.single('image'), updateGift);

// Delete a gift
router.post('/:id/delete', deleteGift);
router.delete('/:id', deleteGift);

module.exports = router;
