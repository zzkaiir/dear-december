
const mongoose = require('mongoose');
const Recipient = require('../models/Recipient');

// Get all recipients
const getAllRecipients = async (req, res, next) => {
    try {
        const recipients = await Recipient.find().sort({ name: 1 });
        res.status(200).render('recipients/index', { recipients });
    } catch (error) {
        next(error);
    }
};

// Open Add Recipient form
const getNewRecipientForm = (req, res) => {
    res.render('recipients/new', {
        error: null,
        recipient: { name: '' }
    });
};

// Get one recipient
const getRecipientById = async (req, res, next) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(404).render('404');
        }

        const recipient = await Recipient.findById(req.params.id);

        if (!recipient) {
            return res.status(404).render('404');
        }

        res.status(200).render('recipients/show', { recipient });
    } catch (error) {
        next(error);
    }
};

// Open Edit Recipient form
const getEditRecipientForm = async (req, res, next) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(404).render('404');
        }

        const recipient = await Recipient.findById(req.params.id);

        if (!recipient) {
            return res.status(404).render('404');
        }

        res.render('recipients/edit', {
            recipient,
            error: null
        });
    } catch (error) {
        next(error);
    }
};

// Create a recipient
const createRecipient = async (req, res, next) => {
    const name = typeof req.body.name === 'string'
        ? req.body.name.trim()
        : '';

    try {
        await Recipient.create({ name });
        res.redirect('/recipients');
    } catch (error) {
        if (error.name === 'ValidationError') {
            return res.status(400).render('recipients/new', {
                error: Object.values(error.errors)
                    .map(item => item.message)
                    .join(', '),
                recipient: { name }
            });
        }

        if (error.code === 11000) {
            return res.status(400).render('recipients/new', {
                error: 'A recipient with this name already exists.',
                recipient: { name }
            });
        }

        next(error);
    }
};

// Update a recipient
const updateRecipient = async (req, res, next) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return res.status(404).render('404');
    }

    const name = typeof req.body.name === 'string'
        ? req.body.name.trim()
        : '';

    try {
        const recipient = await Recipient.findByIdAndUpdate(
            req.params.id,
            { name },
            { new: true, runValidators: true }
        );

        if (!recipient) {
            return res.status(404).render('404');
        }

        res.redirect('/recipients');
    } catch (error) {
        if (error.name === 'ValidationError' || error.code === 11000) {
            return res.status(400).render('recipients/edit', {
                error: error.code === 11000
                    ? 'A recipient with this name already exists.'
                    : Object.values(error.errors)
                        .map(item => item.message)
                        .join(', '),
                recipient: {
                    _id: req.params.id,
                    name
                }
            });
        }

        next(error);
    }
};

// Delete a recipient
const deleteRecipient = async (req, res, next) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(404).render('404');
        }

        const recipient = await Recipient.findByIdAndDelete(req.params.id);

        if (!recipient) {
            return res.status(404).render('404');
        }

        res.redirect('/recipients');
    } catch (error) {
        next(error);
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
