
require('dotenv').config();

const mongoose = require('mongoose');
const connectDB = require('./config/db');

const Wish = require('./models/Wish');
const Collection = require('./models/Collection');
const Gift = require('./models/Gift');
const Recipient = require('./models/Recipient');
const Budget = require('./models/Budget');

const { collections, getWishes } = require('./data/wishes');

const seedDatabase = async () => {
    try {
        await connectDB();

        console.log('Starting database seeding...');

        // Create sample collections
        const savedCollections = [];

        for (const collectionData of collections) {
            const collection = await Collection.findOneAndUpdate(
                { title: collectionData.title },
                { $setOnInsert: collectionData },
                { returnDocument: 'after', upsert: true }
            );

            savedCollections.push(collection);
        }

        console.log('Sample collections added.');

        // Create sample wishes
        const wishes = getWishes(savedCollections);

        for (const wishData of wishes) {
            await Wish.findOneAndUpdate(
                { title: wishData.title },
                { $setOnInsert: wishData },
                { returnDocument: 'after', upsert: true }
            );
        }

        console.log('Sample wishes added.');

        // Create sample recipients
        const recipientNames = ['Mom', 'Dad', 'Best Friend'];
        const savedRecipients = [];

        for (const name of recipientNames) {
            const recipient = await Recipient.findOneAndUpdate(
                { name },
                { $setOnInsert: { name } },
                { returnDocument: 'after', upsert: true }
            );

            savedRecipients.push(recipient);
        }

        console.log('Sample recipients added.');

        // Create sample gifts
        const gifts = [
            {
                title: 'Luxury Perfume',
                price: 45000,
                status: 'Planned',
                recipient: savedRecipients[0]._id
            },
            {
                title: 'Leather Wallet',
                price: 25000,
                status: 'Purchased',
                recipient: savedRecipients[1]._id
            },
            {
                title: 'Cozy Winter Scarf',
                price: 12000,
                status: 'Wrapped',
                recipient: savedRecipients[2]._id
            },
            {
                title: 'Wireless Headphones',
                price: 65000,
                status: 'Planned',
                recipient: savedRecipients[1]._id
            },
            {
                title: 'Skincare Gift Set',
                price: 30000,
                status: 'Purchased',
                recipient: savedRecipients[0]._id
            }
        ];

        for (const giftData of gifts) {
            await Gift.findOneAndUpdate(
                { title: giftData.title },
                { $setOnInsert: giftData },
                { returnDocument: 'after', upsert: true }
            );
        }

        console.log('Sample gifts added.');

        // Create a sample budget if one does not exist
        await Budget.findOneAndUpdate(
            {},
            { $setOnInsert: { total: 500000 } },
            { returnDocument: 'after', upsert: true }
        );

        console.log('Sample budget added.');
        console.log('Database seeding completed successfully.');

    } catch (error) {
        console.error('Database seeding failed:', error);
        process.exitCode = 1;
    } finally {
        await mongoose.connection.close();
        console.log('MongoDB connection closed.');
    }
};

seedDatabase();
