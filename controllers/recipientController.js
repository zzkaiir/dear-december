
const mongoose = require('mongoose');
const Recipient = require('../models/Recipient');

// Get all recipients
const getAllRecipients = async (req, res) => {
    try {
        const recipients = await Recipient.find().sort({ name: 1 });
        res.status(200).render('recipients/index', { recipients });
    } catch (error) {
        console.error(error);
        res.status(500).send('Error loading recipients');
    }
};

// Open Add Recipient form
const getNewRecipientForm = (req, res) => {
    res.render('recipients/new');
};

// Get one recipient
const getRecipientById = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).send('Invalid recipient ID');
        }

        const recipient = await Recipient.findById(req.params.id);

        if (!recipient) {
            return res.status(404).send('Recipient not found');
        }

        res.status(200).render('recipients/show', { recipient });
    } catch (error) {
        console.error(error);
        res.status(500).send('Error loading recipient');
    }
};

// Open Edit Recipient form
const getEditRecipientForm = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).send('Invalid recipient ID');
        }

        const recipient = await Recipient.findById(req.params.id);

        if (!recipient) {
            return res.status(404).send('Recipient not found');
        }

        res.render('recipients/edit', { recipient });
    } catch (error) {
        console.error(error);
        res.status(500).send('Error loading edit form');
    }
};

// Create a recipient
const createRecipient = async (req, res) => {
    try {
        const { name } = req.body;

        await Recipient.create({ name });

        res.redirect('/recipients');
    } catch (error) {
        console.error(error);
        res.status(400).send('Error creating recipient');
    }
};

// Update a recipient
const updateRecipient = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).send('Invalid recipient ID');
        }

        const { name } = req.body;

        const recipient = await Recipient.findByIdAndUpdate(
            req.params.id,
            { name },
            { returnDocument: 'after', runValidators: true }
        );

        if (!recipient) {
            return res.status(404).send('Recipient not found');
        }

        res.redirect('/recipients');
    } catch (error) {
        console.error(error);
        res.status(400).send('Error updating recipient');
    }
};

// Delete a recipient
const deleteRecipient = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).send('Invalid recipient ID');
        }

        const recipient = await Recipient.findByIdAndDelete(req.params.id);

        if (!recipient) {
            return res.status(404).send('Recipient not found');
        }

        res.redirect('/recipients');
    } catch (error) {
        console.error(error);
        res.status(500).send('Error deleting recipient');
    }
};

module.exports = {
    getAllRecipients,
    getNewRecipientForm,
    getRecipientById,
    getEditRecipientForm,
    createRecipient,
    updateRecipient,
    deleteRecipient
};
