const express = require('express');
const router = express.Router();

const collectionController = require('../controllers/collectionController');

// Display all collections
router.get('/', collectionController.getAllCollections);

// Show the create collection form
router.get('/new', collectionController.showAddForm);

// Create a new collection
router.post('/', collectionController.createCollection);

// Show the edit collection form
router.get('/:id/edit', collectionController.showEditForm);

// Update an existing collection
router.post('/:id/edit', collectionController.updateCollection);

// Delete a collection
router.post('/:id/delete', collectionController.deleteCollection);

// Display collection details
router.get('/:id', collectionController.getCollectionById);

module.exports = router;