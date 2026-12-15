
const axios = require('axios');

const API_URL = 'https://api.frankfurter.dev/v2';

const convertCurrency = async (amount, from, to) => {
    const numericAmount = Number(amount);

    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
        throw new Error('Please enter a valid positive amount.');
    }

    if (!from || !to) {
        throw new Error('Please select both currencies.');
    }

    if (from === to) {
        return {
            amount: numericAmount,
            from,
            to,
            rate: 1,
            result: numericAmount
        };
    }

    try {
        const response = await axios.get(
            `${API_URL}/rate/${from.toLowerCase()}/${to.toLowerCase()}`,
            {
                params: {
                    providers: 'nbk'
                },
                timeout: 10000
            }
        );

        const rate = response.data.rate;

        if (!Number.isFinite(rate) || rate <= 0) {
            throw new Error('Exchange rate is not available.');
        }

        return {
            amount: numericAmount,
            from,
            to,
            rate,
            result: numericAmount * rate
        };
    } catch (error) {
        if (error.response) {
            throw new Error(
                error.response.data.message ||
                'Unable to get the exchange rate from the National Bank of Kazakhstan.'
            );
        }

        if (error.code === 'ECONNABORTED') {
            throw new Error('Currency service request timed out.');
        }

        throw error;
    }
};

module.exports = { convertCurrency };
