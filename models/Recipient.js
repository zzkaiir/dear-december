
const mongoose = require('mongoose');

const recipientSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
        minlength: 2,
        maxlength: 50
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Recipient', recipientSchema);
