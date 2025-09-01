const express = require('express');
const router = express.Router();
const { createContentController, getLessonContentController,updateLessonContentController} = require('../../controllers/lesson/lessonContent.controller');


router.get('/:lesson_id', getLessonContentController);
router.post('/create', createContentController)
router.put('/update/:lesson_id',updateLessonContentController)


module.exports = router;