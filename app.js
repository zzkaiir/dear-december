
require('dotenv').config();

const express = require('express');
const connectDB = require('./config/db');

const giftRoutes = require('./routes/giftRoutes');
const recipientRoutes = require('./routes/recipientRoutes');

const app = express();

app.set('view engine', 'ejs');

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static('public'));

// Application routes
app.use('/gifts', giftRoutes);
app.use('/recipients', recipientRoutes);

app.get('/', (req, res) => {
    res.send('Dear December is running!');
});

const PORT = process.env.PORT || 3000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
};

startServer();
