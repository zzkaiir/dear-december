const mongoose = require('mongoose');
const Wish = require('../models/Wish');
const Collection = require('../models/Collection');
const fs = require('fs/promises');
const path = require('path');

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

// Get all wishes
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

        // Search by title
        if (search) {
            const safeSearch = search.replace(
                /[.*+?^${}()|[\]\\]/g, '\\$&'
            );

            filter.title = new RegExp(safeSearch, 'i');
        }

        if (category) {
            filter.category = category;
        }

        if (priority) {
            filter.priority = Number(priority);
        }

        // Pagination
        const limit = 8;

        const total = await Wish.countDocuments(filter);

        const pages = Math.max(
            1,
            Math.ceil(total / limit)
        );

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

    // Check if the collection exists
    if (wish.collectionId &&
        !await Collection.exists({ _id: wish.collectionId })) {

        wish.invalidate(
            'collectionId',
            'Choose an existing collection.'
        );
    }

    // Validate the image URL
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

// Remove an uploaded photo
async function removePhoto(imagePath) {

    // Only remove files created by the upload middleware
    if (!/^\/uploads\/\d+-\d+(\.[a-z0-9]+)?$/i.test(imagePath)) {
        return;
    }

    const file = path.join(
        __dirname,
        '../public/uploads',
        path.basename(imagePath)
    );

    try {
        await fs.unlink(file);

    } catch (error) {
        if (error.code !== 'ENOENT') {
            console.error(error.message);
        }
    }
}

// Check image format and file content
async function isImage(file) {

    const data = await fs.readFile(file.path);

    const ext = path.extname(file.filename);

    const header = data.subarray(0, 12).toString('hex');

    switch (file.mimetype) {

        case 'image/jpeg':
            return ['.jpg', '.jpeg'].includes(ext)
                && header.startsWith('ffd8ff');

        case 'image/png':
            return ext === '.png'
                && header.startsWith('89504e470d0a1a0a');

        case 'image/gif':
            return ext === '.gif'
                && /^(474946383761|474946383961)/.test(header);

        case 'image/webp':
            return ext === '.webp'
                && /^52494646.{8}57454250/.test(header);

        default:
            return false;
    }
}

// Create or update a wish
async function submitWish(req, res, next, editing) {

    const uploadPath = req.file
        ? '/uploads/' + req.file.filename
        : '';

    let saved = false;
    let previous = '';

    try {

        // Find an existing wish or create a new one
        const wish = editing
            ? await findWish(req.params.id)
            : new Wish();

        if (!wish) {
            return res.status(404).render('404');
        }

        // Save the previous image path
        previous = wish.imagePath;

        const body = req.body || {};

        // Get form data
        wish.title = body.title;
        wish.description = body.description;
        wish.price = body.price;
        wish.category = body.category;
        wish.priority = body.priority;
        wish.imageUrl = body.imageUrl;
        wish.collectionId = body.collectionId || null;

        // Handle upload errors
        if (req.imageError) {
            wish.invalidate('imagePath', req.imageError);
        }

        // Save the new image path
        if (req.file) {

            if (await isImage(req.file)) {

                wish.imagePath = uploadPath;

            } else {

                wish.invalidate(
                    'imagePath',
                    'Check the image format and file extension.'
                );
            }

        } else if (body.removeImage === 'yes') {

            wish.imagePath = '';
        }

        // Validate and save to MongoDB
        await saveWish(wish);

        saved = true;

        // Remove the previous photo after a successful update
        if (previous && previous !== wish.imagePath) {
            await removePhoto(previous);
        }

        return res.redirect('/wishes');

    } catch (error) {

        if (error.name !== 'ValidationError') {
            return next(error);
        }

        // Display validation errors
        const errors = Object.values(error.errors)
            .map(item => item.message);

        if (req.file) {
            errors.push(
                'Select the photo again before saving.'
            );
        }

        const collections = await Collection.find();

        return res.status(400).render(
            editing ? 'wishes/edit' : 'wishes/new',
            {
                wish: {
                    ...req.body,
                    _id: req.params.id,
                    imagePath: previous
                },
                collections,
                categories,
                errors
            }
        );

    } finally {

        // Remove an unused file if saving failed
        if (req.file && !saved) {
            await fs.unlink(req.file.path)
                .catch(err => console.error(err.message));
        }
    }
}

// Create a new wish
exports.createWish = (req, res, next) => {
    return submitWish(req, res, next, false);
};

// Update an existing wish
exports.updateWish = (req, res, next) => {
    return submitWish(req, res, next, true);
};

// Find a wish and validate its ID
async function findWish(id) {

    if (!mongoose.isObjectIdOrHexString(id)) {
        return null;
    }

    return Wish.findById(id);
}

// Display wish details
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

// Delete a wish and its uploaded photo
exports.deleteWish = async (req, res, next) => {
    try {
        const wish = await findWish(req.params.id);

        if (!wish) {
            return res.status(404).render('404');
        }

        await wish.deleteOne();

        await removePhoto(wish.imagePath);

        res.redirect('/wishes');

    } catch (error) {
        next(error);
    }
};