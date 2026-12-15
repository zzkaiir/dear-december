// Sample collections

const collections = [
    {
        title: 'Christmas Dreams',
        description: 'My most wanted Christmas gifts.'
    },
    {
        title: 'Cozy Winter',
        description: 'Little things for warm winter evenings.'
    },
    {
        title: 'Beauty and Style',
        description: 'My favorite beauty and fashion products.'
    }
];

// Create sample wishes using collection IDs

function getWishes(savedCollections) {

    return [
        {
            title: 'Dior Miss Dior Perfume',
            description: 'A floral fragrance for special occasions.',
            category: 'Beauty',
            price: 89000,
            priority: 1,
            collectionId: savedCollections[2]._id
        },

        {
            title: 'Cherry Red Scarf',
            description: 'A soft red scarf for snowy winter days.',
            category: 'Fashion',
            price: 15000,
            priority: 2,
            collectionId: savedCollections[1]._id
        },

        {
            title: 'Christmas Candle',
            description: 'A scented candle with cinnamon and vanilla.',
            category: 'Home',
            price: 8500,
            priority: 3,
            collectionId: savedCollections[1]._id
        },

        {
            title: 'AirPods Max',
            description: 'Wireless headphones for music and studying.',
            category: 'Electronics',
            price: 290000,
            priority: 1,
            collectionId: savedCollections[0]._id
        },

        {
            title: 'Rhode Lip Treatment',
            description: 'A moisturizing lip treatment for winter.',
            category: 'Beauty',
            price: 14500,
            priority: 2,
            collectionId: savedCollections[2]._id
        },

        {
            title: 'Gold Heart Necklace',
            description: 'A delicate necklace with a small heart.',
            category: 'Accessories',
            price: 45000,
            priority: 1,
            collectionId: savedCollections[2]._id
        },

        {
            title: 'Little Women',
            description: 'A beautiful hardcover edition for winter reading.',
            category: 'Books',
            price: 6500,
            priority: 3,
            collectionId: savedCollections[1]._id
        },

        {
            title: 'Cream Knit Sweater',
            description: 'An oversized sweater for cold December days.',
            category: 'Fashion',
            price: 25000,
            priority: 2,
            collectionId: savedCollections[1]._id
        },

        {
            title: 'Pink Cozy Blanket',
            description: 'A warm blanket for Christmas movie nights.',
            category: 'Home',
            price: 18000,
            priority: 3,
            collectionId: savedCollections[1]._id
        },

        {
            title: 'Fujifilm Instax Mini',
            description: 'An instant camera to capture happy memories.',
            category: 'Electronics',
            price: 59000,
            priority: 1,
            collectionId: savedCollections[0]._id
        },

        {
            title: 'Velvet Hair Bow',
            description: 'A burgundy velvet bow for holiday outfits.',
            category: 'Accessories',
            price: 4500,
            priority: 2,
            collectionId: savedCollections[2]._id
        },

        {
            title: 'Christmas Snow Globe',
            description: 'A magical snow globe for my bedroom.',
            category: 'Home',
            price: 12000,
            priority: 3,
            collectionId: savedCollections[0]._id
        }
    ];
}

// Export sample data for seed.js

module.exports = {
    collections,
    getWishes
};