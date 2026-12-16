
const mongoose = require('mongoose');
const Gift = require('../models/Gift');
const Budget = require('../models/Budget');
const Recipient = require('../models/Recipient');
const { convertCurrency } = require('../services/currencyService');

const allowedStatuses = ['Planned', 'Purchased', 'Wrapped'];

// Validate gift form data
const validateGift = async (title, price, status, recipient, imageUrl) => {
    const errors = [];

    if (typeof title !== 'string' || title.trim().length < 2) {
        errors.push('Gift name must contain at least 2 characters.');
    } else if (title.trim().length > 100) {
        errors.push('Gift name cannot exceed 100 characters.');
    }

    if (
        price === '' ||
        price === undefined ||
        !Number.isFinite(Number(price)) ||
        Number(price) < 0
    ) {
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

    if (imageUrl && imageUrl.trim()) {
        try {
            const url = new URL(imageUrl.trim());

            if (!['http:', 'https:'].includes(url.protocol)) {
                errors.push('Photo URL must start with HTTP or HTTPS.');
            }
        } catch {
            errors.push('Please enter a valid Photo URL.');
        }
    }

    return errors;
};

// Get all gifts and calculate budget information
const getAllGifts = async (req, res) => {
    try {
        const limit = 8;
        const requestedPage = Math.max(1, parseInt(req.query.page, 10) || 1);

        const totalGifts = await Gift.countDocuments();
        const totalPages = Math.max(1, Math.ceil(totalGifts / limit));
        const currentPage = Math.min(requestedPage, totalPages);

        const gifts = await Gift.find()
            .populate('recipient')
            .skip((currentPage - 1) * limit)
            .limit(limit);

        let budget = await Budget.findOne();

        if (!budget) {
            budget = await Budget.create({ total: 0 });
        }

        const expenseResult = await Gift.aggregate([
            {
                $group: {
                    _id: null,
                    totalExpenses: { $sum: '$price' }
                }
            }
        ]);

        const totalExpenses = expenseResult.length > 0
            ? expenseResult[0].totalExpenses
            : 0;

        const remaining = budget.total - totalExpenses;

        const percentage = budget.total > 0
            ? (totalExpenses / budget.total) * 100
            : 0;

        res.status(200).render('gifts/index', {
            gifts,
            totalGifts,
            currentPage,
            totalPages,
            budget: budget.total,
            totalExpenses,
            remaining,
            percentage: Math.min(Math.round(percentage), 100),

            budgetError: req.query.budgetError || null,
            budgetInput: req.query.budgetInput ?? null,

            result: req.converterData?.result || null,
            error: req.converterData?.error || null,
            amount: req.converterData?.amount || '',
            from: req.converterData?.from || 'USD',
            to: req.converterData?.to || 'KZT'
        });
    } catch (error) {
        console.error(error);
        res.status(500).send('Error loading gifts');
    }
};

// Convert currency on Gift Planner page
const convertGiftCurrency = async (req, res) => {
    const { amount, from, to } = req.body;

    req.converterData = {
        result: null,
        error: null,
        amount,
        from,
        to
    };

    try {
        req.converterData.result = await convertCurrency(
            amount,
            from,
            to
        );
    } catch (error) {
        req.converterData.error = error.message;
    }

    return getAllGifts(req, res);
};

// Open Add Gift form
const getNewGiftForm = async (req, res) => {
    try {
        const recipients = await Recipient.find().sort({ name: 1 });

        res.render('gifts/new', {
            recipients,
            gift: {},
            errors: []
        });
    } catch (error) {
        console.error(error);
        res.status(500).send('Error loading gift form');
    }
};

// Get one gift
const getGiftById = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(404).render('404');
        }

        const gift = await Gift.findById(req.params.id).populate('recipient');

        if (!gift) {
            return res.status(404).render('404');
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
            return res.status(404).render('404');
        }

        const gift = await Gift.findById(req.params.id);

        if (!gift) {
            return res.status(404).render('404');
        }

        const recipients = await Recipient.find().sort({ name: 1 });

        res.render('gifts/edit', {
            gift,
            recipients,
            errors: []
        });
    } catch (error) {
        console.error(error);
        res.status(500).send('Error loading edit form');
    }
};

// Create a gift
const createGift = async (req, res) => {
    const { title, price, status, recipient, imageUrl } = req.body;

    try {
        const errors = await validateGift(
            title, price, status, recipient, imageUrl
        );

        if (req.imageError) {
            errors.push(req.imageError);
        }

        if (errors.length > 0) {
            const recipients = await Recipient.find().sort({ name: 1 });

            return res.status(400).render('gifts/new', {
                recipients,
                gift: req.body,
                errors
            });
        }

        const imagePath = req.file
            ? '/uploads/' + req.file.filename
            : '';

        await Gift.create({
            title: title.trim(),
            price: Number(price),
            status,
            recipient: recipient || null,
            imagePath,
            imageUrl: req.file ? '' : (imageUrl || '').trim()
        });

        res.redirect('/gifts');
    } catch (error) {
        console.error(error);
        res.status(500).send('Error creating gift');
    }
};

// Update a gift
const updateGift = async (req, res) => {
    let gift;

    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(404).render('404');
        }

        gift = await Gift.findById(req.params.id);

        if (!gift) {
            return res.status(404).render('404');
        }

        const { title, price, status, recipient, imageUrl } = req.body;

        const errors = await validateGift(
            title, price, status, recipient, imageUrl
        );

        if (req.imageError) {
            errors.push(req.imageError);
        }

        if (errors.length > 0) {
            const recipients = await Recipient.find().sort({ name: 1 });

            const formGift = {
                ...gift.toObject(),
                ...req.body,
                _id: gift._id
            };

            return res.status(400).render('gifts/edit', {
                gift: formGift,
                recipients,
                errors
            });
        }

        gift.title = title.trim();
        gift.price = Number(price);
        gift.status = status;
        gift.recipient = recipient || null;

        if (req.file) {
            gift.imagePath = '/uploads/' + req.file.filename;
            gift.imageUrl = '';
        } else if (imageUrl && imageUrl.trim()) {
            gift.imageUrl = imageUrl.trim();
            gift.imagePath = '';
        }

        await gift.save();

        res.redirect('/gifts');
    } catch (error) {
        console.error(error);
        res.status(500).send('Error updating gift');
    }
};

// Delete a gift
const deleteGift = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(404).render('404');
        }

        const gift = await Gift.findByIdAndDelete(req.params.id);

        if (!gift) {
            return res.status(404).render('404');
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
    deleteGift,
    convertGiftCurrency
};
