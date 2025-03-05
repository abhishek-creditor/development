const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
    question: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    answer: {
        type: String,
        required: true,
        unique: true,
        trim: true
    }
});

const Question = mongoose.model('Questions', questionSchema);

module.exports = Question;