
const mongoose = require('mongoose');
const Gift = require('../models/Gift');
const Budget = require('../models/Budget');
const Recipient = require('../models/Recipient');

const allowedStatuses = ['Planned', 'Purchased', 'Wrapped'];

// Validate gift form data
const validateGift = async (title, price, status, recipient) => {
    const errors = [];

    if (!title || title.trim().length < 2) {
        errors.push('Gift name must contain at least 2 characters.');
    }

    if (title && title.trim().length > 100) {
        errors.push('Gift name cannot exceed 100 characters.');
    }

    if (price === '' || price === undefined || !Number.isFinite(Number(price)) || Number(price) < 0) {
        errors.push('Price must be a valid non-negative number.');
    }

    if (!allowedStatuses.includes(status)) {
        errors.push('Please select a valid gift status.');
    }

    if (recipient) {
        if (!mongoose.Types.ObjectId.isValid(recipient)) {
            errors.push('Invalid recipient selected.');
        } else {
            const recipientExists = await Recipient.findById(recipient);

            if (!recipientExists) {
                errors.push('Selected recipient does not exist.');
            }
        }
    }

    return errors;
};

// Get all gifts and calculate budget information
const getAllGifts = async (req, res) => {
    try {
        const gifts = await Gift.find().populate('recipient');

        let budget = await Budget.findOne();

        if (!budget) {
            budget = await Budget.create({ total: 0 });
        }

        const totalExpenses = gifts.reduce((sum, gift) => {
            return sum + gift.price;
        }, 0);

        const remaining = budget.total - totalExpenses;

        const percentage = budget.total > 0
            ? (totalExpenses / budget.total) * 100
            : 0;

        res.status(200).render('gifts/index', {
            gifts,
            budget: budget.total,
            totalExpenses,
            remaining,
            percentage: Math.min(Math.round(percentage), 100)
        });
    } catch (error) {
        console.error(error);
        res.status(500).send('Error loading gifts');
    }
};

// Open Add Gift form
const getNewGiftForm = async (req, res) => {
    try {
        const recipients = await Recipient.find().sort({ name: 1 });

        res.render('gifts/new', { recipients });
    } catch (error) {
        console.error(error);
        res.status(500).send('Error loading gift form');
    }
};

// Get one gift
const getGiftById = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).send('Invalid Gift ID');
        }

        const gift = await Gift.findById(req.params.id).populate('recipient');

        if (!gift) {
            return res.status(404).send('Gift not found');
        }

        res.status(200).render('gifts/show', { gift });
    } catch (error) {
        console.error(error);
        res.status(500).send('Error loading gift');
    }
};

// Open Edit Gift form
const getEditGiftForm = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).send('Invalid Gift ID');
        }

        const gift = await Gift.findById(req.params.id);
        const recipients = await Recipient.find().sort({ name: 1 });

        if (!gift) {
            return res.status(404).send('Gift not found');
        }

        res.render('gifts/edit', {
            gift,
            recipients
        });
    } catch (error) {
        console.error(error);
        res.status(500).send('Error loading edit form');
    }
};

// Create a gift
const createGift = async (req, res) => {
    try {
        const { title, price, status, recipient } = req.body;

        const errors = await validateGift(title, price, status, recipient);

        if (errors.length > 0) {
            return res.status(400).send(errors.join(' '));
        }

        const imagePath = req.file
            ? '/uploads/' + req.file.filename
            : '';

        await Gift.create({
            title: title.trim(),
            price: Number(price),
            status,
            recipient: recipient || null,
            imagePath
        });

        res.redirect('/gifts');
    } catch (error) {
        console.error(error);
        res.status(400).send('Error creating gift');
    }
};

// Update a gift
const updateGift = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).send('Invalid Gift ID');
        }

        const gift = await Gift.findById(req.params.id);

        if (!gift) {
            return res.status(404).send('Gift not found');
        }

        const { title, price, status, recipient } = req.body;

        const errors = await validateGift(title, price, status, recipient);

        if (errors.length > 0) {
            return res.status(400).send(errors.join(' '));
        }

        gift.title = title.trim();
        gift.price = Number(price);
        gift.status = status;
        gift.recipient = recipient || null;

        if (req.file) {
            gift.imagePath = '/uploads/' + req.file.filename;
        }

        await gift.save();

        res.redirect('/gifts');
    } catch (error) {
        console.error(error);
        res.status(400).send('Error updating gift');
    }
};

// Delete a gift
const deleteGift = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).send('Invalid Gift ID');
        }

        const gift = await Gift.findByIdAndDelete(req.params.id);

        if (!gift) {
            return res.status(404).send('Gift not found');
        }

        res.redirect('/gifts');
    } catch (error) {
        console.error(error);
        res.status(500).send('Error deleting gift');
    }
};

module.exports = {
    getAllGifts,
    getNewGiftForm,
    getGiftById,
    getEditGiftForm,
    createGift,
    updateGift,
    deleteGift
};
