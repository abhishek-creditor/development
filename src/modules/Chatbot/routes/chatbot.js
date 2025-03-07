const express = require('express');
const router = express.Router();
const { createQuestion, getQuestions, contactDetail } = require('../controller/chatbotController')

router.get('/', (req,res) => {
    res.send("This is the chatbot routes")
})


// creating the catbot

router.post('/create', createQuestion);
router.get('/question/:section', getQuestions)
router.post('/contact-detail', contactDetail)


module.exports = router;