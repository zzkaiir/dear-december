
require('dotenv').config();

const express = require('express');
const path = require('path');

const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorHandler');

const giftRoutes = require('./routes/giftRoutes');
const recipientRoutes = require('./routes/recipientRoutes');
const budgetRoutes = require('./routes/budgetRoutes');
const budgetController = require('./controllers/budgetController');

const wishRoutes = require('./routes/wishRoutes');
const collectionRoutes = require('./routes/collectionRoutes');
const wishApiRoutes = require('./routes/wishApiRoutes');
const giftApiRoutes = require('./routes/giftApiRoutes');

const app = express();

// View engine
app.set('view engine', 'ejs');

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Main application routes
app.use('/gifts', giftRoutes);
app.use('/recipients', recipientRoutes);
app.use('/wishes', wishRoutes);
app.use('/collections', collectionRoutes);

// Budget management
app.get('/api/budget', budgetController.getBudget);
app.use('/budget', budgetRoutes);

// REST API
app.use('/api/wishes', wishApiRoutes);
app.use('/api/gifts', giftApiRoutes);

// Home page
app.get('/', (req, res) => {
    res.redirect('/wishes');
});

// Custom 404 page
app.use((req, res) => {
    res.status(404).render('404');
});

// Central error handler
app.use(errorHandler);

// Start server after database connection
const PORT = process.env.PORT || 3000;

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error('Failed to start server:', error.message);
        process.exit(1);
    }
};

startServer();
