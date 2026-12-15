
const mongoose = require('mongoose');
const Gift = require('../models/Gift');
require('../models/Recipient');

// Get all gifts in JSON format
exports.getAllGifts = async (req, res, next) => {
    try {
        const gifts = await Gift.find()
            .sort({ createdAt: -1, _id: -1 })
            .populate('recipient');

        res.json(gifts);
    } catch (error) {
        next(error);
    }
};

// Get a single gift by ID
exports.getGiftById = async (req, res, next) => {
    try {
        const id = req.params.id;

        if (!mongoose.isObjectIdOrHexString(id)) {
            return res.status(400).json({
                error: 'Invalid gift ID'
            });
        }

        const gift = await Gift.findById(id)
            .populate('recipient');

        if (!gift) {
            return res.status(404).json({
                error: 'Gift not found'
            });
        }

        res.json(gift);
    } catch (error) {
        next(error);
    }
};

// Create a new gift
exports.createGift = async (req, res, next) => {
    try {
        const { title, price, status, recipient } = req.body;

        const gift = await Gift.create({
            title,
            price,
            status,
            recipient: recipient || null
        });

        res.status(201).json(gift);
    } catch (error) {
        next(error);
    }
};

// Update a gift by ID
exports.updateGift = async (req, res, next) => {
    try {
        const id = req.params.id;

        if (!mongoose.isObjectIdOrHexString(id)) {
            return res.status(400).json({
                error: 'Invalid gift ID'
            });
        }

        const gift = await Gift.findByIdAndUpdate(
            id,
            req.body,
            {
                returnDocument: 'after',
                runValidators: true
            }
        ).populate('recipient');

        if (!gift) {
            return res.status(404).json({
                error: 'Gift not found'
            });
        }

        res.json(gift);
    } catch (error) {
        next(error);
    }
};

// Delete a gift by ID
exports.deleteGift = async (req, res, next) => {
    try {
        const id = req.params.id;

        if (!mongoose.isObjectIdOrHexString(id)) {
            return res.status(400).json({
                error: 'Invalid gift ID'
            });
        }

        const gift = await Gift.findByIdAndDelete(id);

        if (!gift) {
            return res.status(404).json({
                error: 'Gift not found'
            });
        }

        res.json({
            message: 'Gift deleted successfully',
            gift
        });
    } catch (error) {
        next(error);
    }
};
