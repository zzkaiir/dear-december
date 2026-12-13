const express = require('express');
const router = express.Router();

const wishController = require('../controllers/wishController');

// Display all wishes
router.get('/', wishController.getAllWishes);

// Show the create wish form
router.get('/new', wishController.showAddForm);

// Create a new wish
router.post('/', wishController.createWish);

// Show the edit wish form
router.get('/:id/edit', wishController.showEditForm);

// Update an existing wish
router.post('/:id/edit', wishController.updateWish);

// Delete a wish
router.post('/:id/delete', wishController.deleteWish);

// Display wish details
router.get('/:id', wishController.getWishById);

module.exports = router;