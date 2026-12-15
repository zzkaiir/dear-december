
require('dotenv').config();

const express = require('express');
const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorHandler');

const giftRoutes = require('./routes/giftRoutes');
const recipientRoutes = require('./routes/recipientRoutes');
const budgetRoutes = require('./routes/budgetRoutes');
const currencyRoutes = require('./routes/currencyRoutes');

const app = express();

app.set('view engine', 'ejs');

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static('public'));

// Application routes
app.use('/gifts', giftRoutes);
app.use('/recipients', recipientRoutes);
app.use('/budget', budgetRoutes);
app.use('/currency', currencyRoutes);
app.use('/wishes', require('./routes/wishRoutes'));
app.use('/collections', require('./routes/collectionRoutes'));

// Wishlist REST API
app.use('/api/wishes', require('./routes/wishApiRoutes'));
// Gift REST API
app.use('/api/gifts', require('./routes/giftApiRoutes'));

app.get('/', (req, res) => {
    res.send('Dear December is running!');
});

const PORT = process.env.PORT || 3000;

// Handle unknown routes
app.use((req, res) => {
    res.status(404).render('404');
});

// Centralized error handling
app.use(errorHandler);

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
};

startServer();
