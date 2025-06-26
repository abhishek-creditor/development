const express = require('express');
const router = express.Router();
const courseController = require('../../controllers/admin/courseController');
const {createAssignment} = require('../../controllers/admin/courseController')


//couses Routes
router.post('/createCourse', courseController.createCourse);
router.get('/getAllCourses', courseController.getAllCourses);
router.get('/getCourseById', courseController.getCourseById);

//Assignment Routes
router.post('/course/modules/:id/assessment/assignment/', createAssignment);

//Modules Routes
router.post('/modules', courseController.createModule);

//Essay Routes
router.post('/course/modules/:id/assessment/essay', createEssay);
router.get('/course/modules/:id/assessment/essay/all-essays', getAllEssays);
router.get('/course/modules/:id/assessment/essay/:essayid/view', viewEssay);
router.patch('/course/modules/:id/assessment/essay/:essayid/update', updateEssay);
router.get('/course/modules/:id/assessment/essay/:essayid/overview', viewEssayOverview);
router.get('/course/modules/:id/assessment/essay/:essayid/scores', viewScores);
router.get('/course/modules/:id/assessment/essay/:essayid/submission-status', viewSubmissions);
router.get('/course/modules/:id/assessment/essay/:essayid/analytics', viewAnalytics);
router.get('/course/modules/:id/assessment/essay/:essayid/scores/view-submitted-essay/:essay-submission-id', viewSubmittedEssay);
router.post('/course/modules/:id/assessment/essay/:essayid/scores/view-submitted-essay/:essay-submission-id/grade', viewAndGrade);



module.exports = router;