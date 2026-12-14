
const express = require('express');
const router = express.Router();

const {
    getAllRecipients,
    getNewRecipientForm,
    getRecipientById,
    getEditRecipientForm,
    createRecipient,
    updateRecipient,
    deleteRecipient
} = require('../controllers/recipientController');

// Get all recipients
router.get('/', getAllRecipients);

// Open Add Recipient form
router.get('/new', getNewRecipientForm);

// Open Edit Recipient form
router.get('/:id/edit', getEditRecipientForm);

// Get one recipient
router.get('/:id', getRecipientById);

// Create a recipient
router.post('/', createRecipient);

// Update a recipient
router.post('/:id/edit', updateRecipient);
router.put('/:id', updateRecipient);

// Delete a recipient
router.post('/:id/delete', deleteRecipient);
router.delete('/:id', deleteRecipient);

module.exports = router;
