const mongoose = require('mongoose');

const usercontactSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        match: /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/
    },
    phone: {
        type: String,
        required: true,
        match: /^[0-9]{10}$/
    },
    message: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
})

const UserContact = mongoose.model('UserContact', usercontactSchema);

module.exports = UserContact;