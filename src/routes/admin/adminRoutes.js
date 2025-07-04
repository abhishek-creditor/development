const express = require('express');
const router = express.Router();
const courseController = require('../../controllers/admin/courseController');
const { verifyToken ,accessTo} = require('../../middleware/authMiddleware');
const {createAssignment, 
        getAllAssignment, 
        viewAssignment,
        viewAssignmentOverview,
        UpdateAssignmentOverview,
        viewAllAssignmnetQuestions,
        getAssignmentQuestion,
        updateAssignmentQuestion,
        addAssignmnetQuestion,
        viewAssignmentScores,
        viewSumittedAssignment,
        gradeSumittedAssignment,
        viewAssignmnetSubmissionStatus,
        viewAssignmentAnalytics
        } = require('../../controllers/admin/adminAssignmentController')
const{createEssay ,
     getAllEssays,
     viewEssay, 
     updateEssay,
     viewAnalytics,
     viewAndGrade,
     viewEssayOverview,
     viewScores,
     viewSubmissionStatus, 
    viewSubmittedEssay } = require('../../controllers/admin/adminEssayController');

router.use(verifyToken);

//couses Routes
router.post('/createCourse', courseController.createCourse);
router.get('/getAllCourses', courseController.getAllCourses);
router.get('/getCourseById', courseController.getCourseById);

//Assignment Routes
router.post('/course/:courseid/modules/:moduleid/assessment/assignment/',  accessTo('instructor','admin'), createAssignment);
router.get('/course/:courseid/modules/:moduleid/assessment/assignment/all-assignment',  accessTo('instructor','admin'), getAllAssignment);
router.get('/course/:courseid/modules/:moduleid/assessment/assignment/:assignmentid/view',  accessTo('instructor','admin'), viewAssignment);
router.get('/course/:courseid/modules/:moduleid/assessment/assignment/:assignmentid/overview',  accessTo('instructor','admin'), viewAssignmentOverview);
router.patch('/course/:courseid/modules/:moduleid/assessment/assignment/:assignmentid/update',  accessTo('instructor','admin'), UpdateAssignmentOverview);
router.get('/course/:courseid/modules/:moduleid/assessment/assignment/:assignmentid/questions',  accessTo('instructor','admin'), viewAllAssignmnetQuestions);
router.get('/course/:courseid/modules/:moduleid/assessment/assignment/:assignmentid/questions/:questionid',  accessTo('instructor','admin'), getAssignmentQuestion );
router.patch('/course/:courseid/modules/:moduleid/assessment/assignment/:assignmentid/questions/:questionid/update',  accessTo('instructor','admin'), updateAssignmentQuestion );
router.post('/course/:courseid/modules/:moduleid/assessment/assignment/:assignmentid/add-question',  accessTo('instructor','admin'), addAssignmnetQuestion);
router.get('/course/:courseid/modules/:moduleid/assessment/assignment/:assignmentid/scores',  accessTo('instructor','admin'), viewAssignmentScores);
router.get('/course/:courseid/modules/:moduleid/assessment/assignment/:assignmentid/scores/view-sumitted-assignment/:assignmentsubmissionid',  accessTo('instructor','admin'), viewSumittedAssignment);
router.post('/course/:courseid/modules/:moduleid/assessment/assignment/:assignmentid/scores/view-sumitted-assignment/:assignmentsubmissionid/grade',  accessTo('instructor','admin'), gradeSumittedAssignment )
router.get('/course/:courseid/modules/:moduleid/assessment/assignment/:assignmentid/submission-status',  accessTo('instructor','admin'), viewAssignmnetSubmissionStatus );
router.get('/course/:courseid/modules/:moduleid/assessment/assignment/:assignmentid/analytics',  accessTo('instructor','admin'), viewAssignmentAnalytics);

//Modules Routes
router.post('/modules', courseController.createModule);

//Essay Routes
router.post('/course/:courseid/modules/:moduleid/assessment/essay',  accessTo('instructor','admin'), createEssay);
router.get('/course/:courseid/modules/:moduleid/assessment/essay/all-essays', accessTo('instructor','admin'), getAllEssays);
router.get('/course/:courseid/modules/:moduleid/assessment/essay/:essayid/view',  accessTo('instructor','admin'), viewEssay);
router.patch('/course/:courseid/modules/:moduleid/assessment/essay/:essayid/update',  accessTo('instructor','admin'), updateEssay);
router.get('/course/:courseid/modules/:moduleid/assessment/essay/:essayid/overview',  accessTo('instructor','admin'), viewEssayOverview);
router.get('/course/:courseid/modules/:moduleid/assessment/essay/:essayid/scores',  accessTo('instructor','admin'), viewScores);
router.get('/course/:courseid/modules/:moduleid/assessment/essay/:essayid/submission-status',  accessTo('instructor','admin'), viewSubmissionStatus);
router.get('/course/:courseid/modules/:moduleid/assessment/essay/:essayid/analytics',  accessTo('instructor','admin'), viewAnalytics);
router.get('/course/:courseid/modules/:moduleid/assessment/essay/:essayid/scores/view-submitted-essay/:essaysubmissionid',  accessTo('instructor','admin'), viewSubmittedEssay);
router.post('/course/:courseid/modules/:moduleid/assessment/essay/:essayid/scores/view-submitted-essay/:essaysubmissionid/grade',  accessTo('instructor','admin'), viewAndGrade);



module.exports = router;