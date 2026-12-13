const mongoose = require('mongoose');

const wishSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Wish title is required'],
        trim: true,
        minlength: [2, 'Title must contain at least 2 characters'],
        maxlength: [100, 'Title cannot exceed 100 characters']
    },

    description: {
        type: String,
        trim: true,
        maxlength: [500, 'Description cannot exceed 500 characters']
    },

    imageUrl: {
        type: String,
        trim: true,
        default: ''
    },

    imagePath: {
        type: String,
        default: ''
    },

    category: {
        type: String,
        required: [true, 'Category is required'],
        enum: {
            values: [
                'Beauty',
                'Fashion',
                'Home',
                'Books',
                'Electronics',
                'Accessories',
                'Other'
            ],
            message: 'Please select a valid category'
        }
    },

    // 1 = High, 2 = Medium, 3 = Low
    priority: {
        type: Number,
        required: true,
        enum: {
            values: [1, 2, 3],
            message: 'Please select a valid priority'
        },
        default: 2
    },

    // A wish can optionally belong to a collection
    collectionId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Collection',
        default: null
    },

    price: {
        type: Number,
        required: [true, 'Price is required'],
        min: [0, 'Price cannot be negative']
    }

}, {
    timestamps: true
});

module.exports = mongoose.model('Wish', wishSchema);