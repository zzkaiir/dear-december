const mongoose = require('mongoose');
const Wish = require('../models/Wish');
const Collection = require('../models/Collection');

// Get all wishes
exports.getAllWishes = async (req, res, next) => {
    try {
        const wishes = await Wish.find()
            .populate('collectionId')
            .sort({ createdAt: -1 });

        res.render('wishes/index', { wishes });

    } catch (error) {
        next(error);
    }
};

// Show the add wish form
exports.showAddForm = async (req, res, next) => {
    try {
        const collections = await Collection.find();

        res.render('wishes/new', {
            collections,
            wish: {},
            errors: []
        });

    } catch (error) {
        next(error);
    }
};

// Create a new wish
exports.createWish = async (req, res, next) => {
    const wish = new Wish({
        title: req.body.title,
        description: req.body.description,
        price: req.body.price,
        category: req.body.category,
        priority: req.body.priority,
        imageUrl: req.body.imageUrl,
        collectionId: req.body.collectionId || null
    });

    try {
        await wish.save();

        res.redirect('/wishes');

    } catch (error) {
        if (error.name !== 'ValidationError') {
            return next(error);
        }

        try {
            const collections = await Collection.find();

            const errors = Object.values(error.errors)
                .map(err => err.message);

            res.status(400).render('wishes/new', {
                collections,
                wish: req.body,
                errors
            });

        } catch (dbError) {
            next(dbError);
        }
    }
};

// Find a wish by ID and handle invalid IDs
async function findWish(id) {
    if (!mongoose.isObjectIdOrHexString(id)) {
        return null;
    }

    return Wish.findById(id);
}

// Show wish details
exports.getWishById = async (req, res, next) => {
    try {
        const wish = await findWish(req.params.id);

        if (!wish) {
            return res.status(404).render('404');
        }

        await wish.populate('collectionId');

        res.render('wishes/details', { wish });

    } catch (error) {
        next(error);
    }
};

// Show the edit wish form
exports.showEditForm = async (req, res, next) => {
    try {
        const wish = await findWish(req.params.id);

        if (!wish) {
            return res.status(404).render('404');
        }

        const collections = await Collection.find();

        res.render('wishes/edit', {
            wish,
            collections,
            errors: []
        });

    } catch (error) {
        next(error);
    }
};

// Update an existing wish
exports.updateWish = async (req, res, next) => {
    try {
        const wish = await findWish(req.params.id);

        if (!wish) {
            return res.status(404).render('404');
        }

        wish.title = req.body.title;
        wish.description = req.body.description;
        wish.price = req.body.price;
        wish.category = req.body.category;
        wish.priority = req.body.priority;
        wish.imageUrl = req.body.imageUrl;
        wish.collectionId = req.body.collectionId || null;

        try {
            await wish.save();

        } catch (error) {
            if (error.name !== 'ValidationError') {
                return next(error);
            }

            const collections = await Collection.find();

            const errors = Object.values(error.errors)
                .map(err => err.message);

            return res.status(400).render('wishes/edit', {
                wish: { ...req.body, _id: wish._id },
                collections,
                errors
            });
        }

        res.redirect('/wishes');

    } catch (error) {
        next(error);
    }
};

// Delete a wish
exports.deleteWish = async (req, res, next) => {
    try {
        const wish = await findWish(req.params.id);

        if (!wish) {
            return res.status(404).render('404');
        }

        await wish.deleteOne();

        res.redirect('/wishes');

    } catch (error) {
        next(error);
    }
};