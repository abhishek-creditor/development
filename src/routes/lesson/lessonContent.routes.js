const express = require('express');
const router = express.Router();
const { createContentController, getLessonContentController} = require('../../controllers/lesson/lessonContent.controller');


router.get('/:lesson_id', getLessonContentController);
router.post('/create', createContentController)


module.exports = router;