const express = require('express');
const router = express.Router();

const wishController = require('../controllers/wishController');
const upload = require('../middleware/upload');

// Upload one image
const receiveImage = upload.single('image');

// Handle image upload errors
function uploadWish(req, res, next) {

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

// Display all wishes
router.get('/', wishController.getAllWishes);

// Show the create wish form
router.get('/new', wishController.showAddForm);

// Create a wish with an optional image
router.post('/', uploadWish, wishController.createWish);

// Show the edit wish form
router.get('/:id/edit', wishController.showEditForm);

// Update a wish with an optional image
router.post('/:id/edit', uploadWish, wishController.updateWish);

// Delete a wish
router.post('/:id/delete', wishController.deleteWish);

// Display wish details
router.get('/:id', wishController.getWishById);

module.exports = router;