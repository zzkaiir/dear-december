
const express = require('express');
const router = express.Router();

const upload = require('../middleware/upload');
// Upload one image
const receiveImage = upload.single('image');

// Handle image upload errors
function uploadGift(req, res, next) {
    receiveImage(req, res, (error) => {
        if (error) {
            if (error.code === 'LIMIT_FILE_SIZE') {
                req.imageError = 'Choose an image up to 5 MB.';
            } else if (
                error.name === 'MulterError' ||
                error.message.includes('Only JPEG')
            ) {
                req.imageError =
                    'Choose one JPEG, PNG, WebP or GIF image.';
            } else {
                return next(error);
            }

            req.file = undefined;
        }

        next();
    });
}

const {
    getAllGifts,
    getNewGiftForm,
    getGiftById,
    getEditGiftForm,
    createGift,
    updateGift,
    deleteGift,
    convertGiftCurrency
} = require('../controllers/giftController');

// Get all gifts
router.get('/', getAllGifts);

// Open Add Gift form
router.get('/new', getNewGiftForm);

// Open Edit Gift form
router.get('/:id/edit', getEditGiftForm);

// Get one gift
router.get('/:id', getGiftById);

// Create a gift with an optional image
router.post('/', uploadGift, createGift);
// Convert currency on Gift Planner page
router.post('/convert', convertGiftCurrency);

// Update a gift with an optional new image
router.post('/:id/edit', uploadGift, updateGift);
router.put('/:id', uploadGift, updateGift);

// Delete a gift
router.post('/:id/delete', deleteGift);
router.delete('/:id', deleteGift);

module.exports = router;
