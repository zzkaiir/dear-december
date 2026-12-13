
const express = require('express');
const router = express.Router();

const {
    getAllRecipients,
    getRecipientById,
    createRecipient,
    updateRecipient,
    deleteRecipient
} = require('../controllers/recipientController');

// Get all recipients
router.get('/', getAllRecipients);

// Get one recipient
router.get('/:id', getRecipientById);

// Create a recipient
router.post('/', createRecipient);

// Update a recipient
router.put('/:id', updateRecipient);

// Delete a recipient
router.delete('/:id', deleteRecipient);

module.exports = router;
