const mongoose = require('mongoose');
const Wish = require('../models/Wish');
const Collection = require('../models/Collection');

// Get categories from the Wish model
const categories = Wish.schema.path('category').enumValues;

// Available sorting options
const sorts = {
    newest: { createdAt: -1 },
    title: { title: 1 },
    cheap: { price: 1 },
    expensive: { price: -1 },
    priority: { priority: 1 }
};

// Get all wishes with search, filtering, sorting and pagination
exports.getAllWishes = async (req, res, next) => {
    try {
        const query = req.query;

        // Search
        const search = typeof query.q === 'string'
            ? query.q.trim().slice(0, 100)
            : '';

        // Category filter
        const category = categories.includes(query.category)
            ? query.category
            : '';

        // Priority filter
        const priority = ['1', '2', '3'].includes(query.priority)
            ? query.priority
            : '';

        // Sorting
        const sort = typeof query.sort === 'string'
            && Object.hasOwn(sorts, query.sort)
            ? query.sort
            : 'newest';

        const filter = {};

        // Search by wish title
        if (search) {
            const safeSearch = search.replace(
                /[.*+?^${}()|[\]\\]/g, '\\$&'
            );

            filter.title = new RegExp(safeSearch, 'i');
        }

        // Filter by category
        if (category) {
            filter.category = category;
        }

        // Filter by priority
        if (priority) {
            filter.priority = Number(priority);
        }

        // Pagination
        const limit = 8;

        const total = await Wish.countDocuments(filter);

        const pages = Math.max(1, Math.ceil(total / limit));

        const page = Math.min(
            pages,
            Math.max(1, parseInt(query.page, 10) || 1)
        );

        // Get wishes from MongoDB
        const wishes = await Wish.find(filter)
            .sort({ ...sorts[sort], _id: -1 })
            .skip((page - 1) * limit)
            .limit(limit)
            .populate('collectionId');

        // Keep filters when changing pages
        const params = new URLSearchParams({
            q: search,
            category,
            priority,
            sort
        });

        // Display the wishlist page
        res.render('wishes/index', {
            wishes,
            search,
            category,
            categories,
            priority,
            sort,
            total,
            pages,
            page,
            pageLink: '/wishes?' + params.toString() + '&page='
        });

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
            categories,
            wish: {},
            errors: []
        });

    } catch (error) {
        next(error);
    }
};

// Validate and save a wish
async function saveWish(wish) {

    // Check if the selected collection exists
    if (wish.collectionId &&
        !await Collection.exists({ _id: wish.collectionId })) {

        wish.invalidate(
            'collectionId',
            'Choose an existing collection.'
        );
    }

    // Check the image URL
if (wish.imageUrl) {
    try {
        const url = new URL(wish.imageUrl);

        if (!['http:', 'https:'].includes(url.protocol)) {
            wish.invalidate(
                'imageUrl',
                'Use an HTTP or HTTPS link.'
            );
        }

    } catch {
        wish.invalidate(
            'imageUrl',
            'Enter a valid image URL.'
        );
    }
}

    await wish.save();
}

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
        await saveWish(wish);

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
                categories,
                wish: req.body,
                errors
            });

        } catch (dbError) {
            next(dbError);
        }
    }
};

// Find a wish and check its ID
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

        res.render('wishes/details', {
            wish
        });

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
            categories,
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

        // Update wish information
        wish.title = req.body.title;
        wish.description = req.body.description;
        wish.price = req.body.price;
        wish.category = req.body.category;
        wish.priority = req.body.priority;
        wish.imageUrl = req.body.imageUrl;
        wish.collectionId = req.body.collectionId || null;

        try {
            await saveWish(wish);

        } catch (error) {

            if (error.name !== 'ValidationError') {
                return next(error);
            }

            const collections = await Collection.find();

            const errors = Object.values(error.errors)
                .map(err => err.message);

            return res.status(400).render('wishes/edit', {
                wish: {
                    ...req.body,
                    _id: wish._id
                },
                collections,
                categories,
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