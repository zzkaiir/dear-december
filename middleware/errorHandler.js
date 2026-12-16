
const errorHandler = (err, req, res, next) => {
    console.error(err.stack || err);

    // Do not handle the error if the response has already started
    if (res.headersSent) {
        return next(err);
    }

    // Handle invalid MongoDB ObjectId
    if (err.name === 'CastError') {
        return res.status(404).render('404');
    }

    // Handle other errors
    const statusCode =
        err.statusCode || err.status || 500;

    const safeStatusCode =
        statusCode >= 400 && statusCode < 600
            ? statusCode
            : 500;

    const isServerError = safeStatusCode >= 500;

    return res.status(safeStatusCode).render('error', {
        statusCode: safeStatusCode,
        title: isServerError
            ? 'Something went wrong'
            : 'Invalid request',
        message: isServerError
            ? 'Something went wrong. Please try again later.'
            : 'Please check your request and try again.'
    });
};

module.exports = errorHandler;
