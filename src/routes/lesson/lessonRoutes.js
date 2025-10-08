const express = require('express');
const router = express.Router({mergeParams : true});
const { verifyToken ,accessTo} = require('../../middleware/authMiddleware');

const {getAllLessons, viewLesson, updatelesson, deletelesson,
viewInImmersiveReader, createLesson, getBlockTypes, getIndividualBlockTypeTemplates,
 addLessonBlock, editLessonBlock, publishLesson, getAllLessonTemplates, getLessonTemplate, 
 deleteEachLessonBlock} = require('../../controllers/lesson/lessonController');

 router.use(verifyToken);

//Lesson apis
router.get('/all-lessons',  accessTo('instructor','admin'), getAllLessons);
router.get('/:lessonid/view',  accessTo('instructor','admin'), viewLesson);
router.patch('/:lessonid/update',  accessTo('instructor','admin'), updatelesson);
router.delete('/:lessonid/delete',  accessTo('instructor','admin'), deletelesson);
router.get('/:lessonid/view/immersive-reader',  accessTo('instructor','admin'), viewInImmersiveReader);


//lesdon editor apis
router.post('/create-lesson',  accessTo('instructor','admin'), createLesson);
router.get('/all-block-types', accessTo('instructor','admin'), getBlockTypes);
router.get('/block-type/:blocktypeid/' , accessTo('instructor','admin'), getIndividualBlockTypeTemplates);
router.get('/:lessonblockid/delete', accessTo('instructor','admin'),deleteEachLessonBlock)
router.post('/:lessonid/block-type/:blocktypeid/templates/:templateid/lesson-block/create',  accessTo('instructor','admin'), addLessonBlock );
router.patch('/:lessonid/block-type/:blocktypeid/templates/:templateid/lesson-block/:lessonblockid',  accessTo('instructor','admin'), editLessonBlock);
router.patch('/:lessonid/publish-lesson',  accessTo('instructor','admin'), publishLesson);

//for pre-builded lesson templates 
router.get('/all-lesson-templates', accessTo('instructor','admin'), getAllLessonTemplates);
// router.get('/lesson-templates/:lessontemplateid', accessTo('instructor','admin'), getLessonTemplate);

module.exports = router;