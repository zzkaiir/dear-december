const mongoose = require('mongoose');

const collectionSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Collection title is required'],
        trim: true,
        minlength: [2, 'Title must contain at least 2 characters'],
        maxlength: [100, 'Title cannot exceed 100 characters']
    },

    description: {
        type: String,
        trim: true,
        maxlength: [500, 'Description cannot exceed 500 characters']
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Collection', collectionSchema);