const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
    section: {
        type: String,
        required: true,
        trim: true,
        enum: ['general_website_questions', 'membership_pricing_questions', 'course_lms_questions', 'community_chat_questions']
    },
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