const express = require('express');
const router = express.Router();
const { createQuestion, getQuestion, contactDetail } = require('../controller/chatbotController')

router.get('/', (req,res) => {
    res.send("This is the chatbot routes")
})


// creating the catbot

router.post('/create', createQuestion);
router.get('/question/:id', getQuestion)
router.post('/contact-detail', contactDetail)


module.exports = router;