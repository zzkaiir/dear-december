
const mongoose = require('mongoose');

const giftSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
        minlength: 2,
        maxlength: 100
    },
    price: {
        type: Number,
        required: true,
        min: 0
    },
    status: {
        type: String,
        enum: ['Planned', 'Purchased', 'Wrapped'],
        default: 'Planned'
    },
    recipient: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Recipient',
        default: null
    },
    imageUrl: {
        type: String,
        default: ''
    },
    imagePath: {
        type: String,
        default: ''
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Gift', giftSchema);
