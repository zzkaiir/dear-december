
const errorHandler = (err, req, res, next) => {
    console.error(err.stack);

    // Handle Multer file upload errors
    if (err.name === 'MulterError') {
        return res.status(400).send(err.message);
    }

    // Handle other upload errors
    if (err.message && err.message.includes('Only JPEG')) {
        return res.status(400).send(err.message);
    }

    // Handle validation errors
    if (err.name === 'ValidationError') {
        return res.status(400).send(err.message);
    }

    // Handle invalid MongoDB ObjectId
    if (err.name === 'CastError') {
        return res.status(400).send('Invalid ID format.');
    }

    res.status(500).send('Something went wrong. Please try again later.');
};

module.exports = errorHandler;
