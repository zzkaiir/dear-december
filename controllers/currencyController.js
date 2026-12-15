
const { convertCurrency } = require('../services/currencyService');

// Display the currency converter page
const getCurrencyConverter = (req, res) => {
    res.render('currency/index', {
        result: null,
        error: null,
        amount: '',
        from: 'USD',
        to: 'KZT'
    });
};

// Convert the selected currency
const convert = async (req, res) => {
    const { amount, from, to } = req.body;

    try {
        const result = await convertCurrency(amount, from, to);

        res.render('currency/index', {
            result,
            error: null,
            amount,
            from,
            to
        });
    } catch (error) {
        res.status(400).render('currency/index', {
            result: null,
            error: error.message,
            amount,
            from,
            to
        });
    }
};

module.exports = {
    getCurrencyConverter,
    convert
};
