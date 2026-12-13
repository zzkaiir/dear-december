const mongoose = require('mongoose');
const Collection = require('../models/Collection');
const Wish = require('../models/Wish');

// Get all collections
exports.getAllCollections = async (req, res, next) => {
    try {
        const collections = await Collection.find()
            .sort({ createdAt: -1 });

        res.render('collections/index', { collections });

    } catch (error) {
        next(error);
    }
};

// Show the add collection form
exports.showAddForm = (req, res) => {
    res.render('collections/new', {
        collection: {},
        errors: []
    });
};

// Create a new collection
exports.createCollection = async (req, res, next) => {
    try {
        const collection = new Collection({
            title: req.body.title,
            description: req.body.description
        });

        await collection.save();

        res.redirect('/collections');

    } catch (error) {
        if (error.name === 'ValidationError') {
            const errors = Object.values(error.errors)
                .map(err => err.message);

            return res.status(400).render('collections/new', {
                collection: req.body,
                errors
            });
        }

        next(error);
    }
};

// Find a collection and check its ID
async function findCollection(id) {
    if (!mongoose.isObjectIdOrHexString(id)) {
        return null;
    }

    return Collection.findById(id);
}

// Show collection details and its wishes
exports.getCollectionById = async (req, res, next) => {
    try {
        const collection = await findCollection(req.params.id);

        if (!collection) {
            return res.status(404).render('404');
        }

        const wishes = await Wish.find({
            collectionId: collection._id
        });

        res.render('collections/details', {
            collection,
            wishes
        });

    } catch (error) {
        next(error);
    }
};

// Show the edit collection form
exports.showEditForm = async (req, res, next) => {
    try {
        const collection = await findCollection(req.params.id);

        if (!collection) {
            return res.status(404).render('404');
        }

        res.render('collections/edit', {
            collection,
            errors: []
        });

    } catch (error) {
        next(error);
    }
};

// Update an existing collection
exports.updateCollection = async (req, res, next) => {
    try {
        const collection = await findCollection(req.params.id);

        if (!collection) {
            return res.status(404).render('404');
        }

        collection.title = req.body.title;
        collection.description = req.body.description;

        await collection.save();

        res.redirect('/collections');

    } catch (error) {
        if (error.name === 'ValidationError') {
            const errors = Object.values(error.errors)
                .map(err => err.message);

            return res.status(400).render('collections/edit', {
                collection: {
                    ...req.body,
                    _id: req.params.id
                },
                errors
            });
        }

        next(error);
    }
};

// Delete a collection but keep its wishes
exports.deleteCollection = async (req, res, next) => {
    try {
        const collection = await findCollection(req.params.id);

        if (!collection) {
            return res.status(404).render('404');
        }

        // Remove the reference from related wishes
        await Wish.updateMany(
            { collectionId: collection._id },
            { $set: { collectionId: null } }
        );

        await collection.deleteOne();

        res.redirect('/collections');

    } catch (error) {
        next(error);
    }
};