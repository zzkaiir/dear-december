
const axios = require('axios');

const API_URL = 'https://api.frankfurter.app';

const convertCurrency = async (amount, from, to) => {
    if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) {
        throw new Error('Please enter a valid positive amount.');
    }

    if (!from || !to) {
        throw new Error('Please select both currencies.');
    }

    if (from === to) {
        return {
            amount: Number(amount),
            from,
            to,
            rate: 1,
            result: Number(amount)
        };
    }

    try {
        const response = await axios.get(`${API_URL}/latest`, {
            params: {
                from,
                to
            },
            timeout: 10000
        });

        const rate = response.data.rates[to];

        if (!rate) {
            throw new Error('Exchange rate is not available.');
        }

        return {
            amount: Number(amount),
            from,
            to,
            rate,
            result: Number(amount) * rate
        };
    } catch (error) {
        if (error.response) {
            throw new Error('Unable to get the exchange rate. Please check the selected currencies.');
        }

        if (error.code === 'ECONNABORTED') {
            throw new Error('Currency service request timed out.');
        }

        throw error;
    }
};

module.exports = { convertCurrency };
