
const Gift = require('../models/Gift');

// Get all gifts
const getAllGifts = async (req, res) => {
    try {
        const gifts = await Gift.find().populate('recipient');
        res.status(200).render('gifts/index', { gifts });
    } catch (error) {
        res.status(500).send('Error loading gifts');
    }
};

// Get one gift
const getGiftById = async (req, res) => {
    try {
        const gift = await Gift.findById(req.params.id).populate('recipient');

        if (!gift) {
            return res.status(404).send('Gift not found');
        }

        res.status(200).render('gifts/show', { gift });
    } catch (error) {
        res.status(500).send('Error loading gift');
    }
};

// Create a gift
const createGift = async (req, res) => {
    try {
        const { title, price, status, recipient, imageUrl, imagePath } = req.body;

        await Gift.create({
            title,
            price,
            status,
            recipient: recipient || null,
            imageUrl,
            imagePath
        });

        res.redirect('/gifts');
    } catch (error) {
        res.status(400).send('Error creating gift');
    }
};

// Update a gift
const updateGift = async (req, res) => {
    try {
        const { title, price, status, recipient, imageUrl, imagePath } = req.body;

        const gift = await Gift.findByIdAndUpdate(
            req.params.id,
            {
                title,
                price,
                status,
                recipient: recipient || null,
                imageUrl,
                imagePath
            },
            { new: true, runValidators: true }
        );

        if (!gift) {
            return res.status(404).send('Gift not found');
        }

        res.redirect('/gifts');
    } catch (error) {
        res.status(400).send('Error updating gift');
    }
};

// Delete a gift
const deleteGift = async (req, res) => {
    try {
        const gift = await Gift.findByIdAndDelete(req.params.id);

        if (!gift) {
            return res.status(404).send('Gift not found');
        }

        res.redirect('/gifts');
    } catch (error) {
        res.status(500).send('Error deleting gift');
    }
};

module.exports = {
    getAllGifts,
    getGiftById,
    createGift,
    updateGift,
    deleteGift
};
