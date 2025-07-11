const express = require('express');
const router = express.Router();
const {getAllLessons, viewLesson, updatelesson, deleteLesson,
viewInImmersiveReader, createLesson, getBlockTypes, getIndividualBlockTypeTemplates,
getIndividualTemplate, addLessonBlock, editLessonBlock, addLesson, getAllLessonTemplates, fetchLessonTemplate } = require('../../controllers/lesson/lessonController');


//Lesson apis
router.get('/all-lessons',  accessTo('instructor','admin'), getAllLessons);
router.get('/:lessonid/view',  accessTo('instructor','admin'), viewLesson);
router.patch('/:lessonid/update',  accessTo('instructor','admin'), updatelesson);
router.delete('/:lessonid/delete',  accessTo('instructor','admin'), deleteLesson);
router.get('/:lessonid/view/immersive-reader',  accessTo('instructor','admin'), viewInImmersiveReader);

//lesdon editor apis
router.post('/create-lesson',  accessTo('instructor','admin'), createLesson);
router.get('/all-block-types', accessTo('instructor','admin'), getBlockTypes);
router.get('/block-type/:blocktypeid/' , accessTo('instructor','admin'), getIndividualBlockTypeTemplates);
// router.get('/block-type/:blocktypeid/templates/:templateid' , accessTo('instructor','admin'), fetchIndividualTemplate);


router.post(':lessonid/block-type/:blocktypeid/templates/:templateid/lesson-block/create',  accessTo('instructor','admin'), addLessonBlock );
router.patch(':lessonid/block-type/:blocktypeid/templates/:templateid/lesson-block/:lessonblockid',  accessTo('instructor','admin'), editLessonBlock);
router.patch(':lessonid/add-lesson',  accessTo('instructor','admin'), addLesson);

//for pre-builded lesson templates 
router.get('/all-lesson-templates', accessTo('instructor','admin'), getAllLessonTemplates);
router.get('/lesson-templates/:lessontemplateid', accessTo('instructor','admin'), fetchLessonTemplate);

module.exports = router;