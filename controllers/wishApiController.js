const mongoose = require('mongoose');
const Wish = require('../models/Wish');

require('../models/Collection');

// Get all wishes in JSON format
exports.getAllWishes = async (req, res, next) => {
    try {
        const wishes = await Wish.find()
            .sort({ createdAt: -1, _id: -1 })
            .populate('collectionId', 'title');

        res.json(wishes);

    } catch (error) {
        next(error);
    }
};

// Get a single wish by ID
exports.getWishById = async (req, res, next) => {
    try {
        const id = req.params.id;

        // Check if the ID is valid
        if (!mongoose.isObjectIdOrHexString(id)) {
            return res.status(400).json({
                error: 'Invalid wish ID'
            });
        }

        // Find the wish in MongoDB
        const wish = await Wish.findById(id)
            .populate('collectionId', 'title');

        // Check if the wish exists
        if (!wish) {
            return res.status(404).json({
                error: 'Wish not found'
            });
        }

        res.json(wish);

    } catch (error) {
        next(error);
    }
};