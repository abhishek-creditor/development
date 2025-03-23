const express = require('express');
const router = express.Router();
const { createSectionsController, getAllSectionsController, createQuestionController, getQuestionsBySectionController, getQuestionResponseController } = require('../controller/chatbotController')

router.get('/', (req,res) => {
    res.send("This is the chatbot routes")
})


// creating the catbot

router.post('/create/section', createSectionsController)
router.get('/all-sections', getAllSectionsController)
router.post('/create/question', createQuestionController);
router.get('/questions/:section_id', getQuestionsBySectionController)
router.get('/responses/:question_id', getQuestionResponseController)


module.exports = router;