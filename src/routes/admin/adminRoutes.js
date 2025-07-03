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
router.post('/course/:courseid/modules/:moduleid/assessment/assignment/', createAssignment);
router.get('/course/:courseid/modules/:moduleid/assessment/assignment/all-assignment', getAllAssignment);
router.get('/course/:courseid/modules/:moduleid/assessment/assignment/:assignmentid/view', viewAssignment);
router.get('/course/:courseid/modules/:moduleid/assessment/assignment/:assignmentid/overview', viewAssignmentOverview);
router.patch('/course/:courseid/modules/:moduleid/assessment/assignment/:assignmentid/update', UpdateAssignmentOverview);
router.get('/course/:courseid/modules/:moduleid/assessment/assignment/:assignmentid/questions', viewAllAssignmnetQuestions);
router.get('/course/:courseid/modules/:moduleid/assessment/assignment/:assignmentid/questions/:questionid', getAssignmentQuestion );
router.patch('/course/:courseid/modules/:moduleid/assessment/assignment/:assignmentid/questions/:questionid/update', updateAssignmentQuestion );
router.post('/course/:courseid/modules/:moduleid/assessment/assignment/:assignmentid/add-question', addAssignmnetQuestion);
router.get('/course/:courseid/modules/:moduleid/assessment/assignment/:assignmentid/scores', viewAssignmentScores);
router.get('/course/:courseid/modules/:moduleid/assessment/assignment/:assignmentid/scores/view-sumitted-assignment/:assignmentsubmissionid', viewSumittedAssignment);
router.post('/course/:courseid/modules/:moduleid/assessment/assignment/:assignmentid/scores/view-sumitted-assignment/:assignmentsubmissionid/grade', gradeSumittedAssignment )
router.get('/course/:courseid/modules/:moduleid/assessment/assignment/:assignmentid/submission-status', viewAssignmnetSubmissionStatus );
router.get('/course/:courseid/modules/:moduleid/assessment/assignment/:assignmentid/analytics', viewAssignmentAnalytics);

//Modules Routes
router.post('/modules', courseController.createModule);

//Essay Routes
router.post('/course/:courseid/modules/:moduleid/assessment/essay', createEssay);
router.get('/course/:courseid/modules/:moduleid/assessment/essay/all-essays', getAllEssays);
router.get('/course/:courseid/modules/:moduleid/assessment/essay/:essayid/view', viewEssay);
router.patch('/course/:courseid/modules/:moduleid/assessment/essay/:essayid/update', updateEssay);
router.get('/course/:courseid/modules/:moduleid/assessment/essay/:essayid/overview', viewEssayOverview);
router.get('/course/:courseid/modules/:moduleid/assessment/essay/:essayid/scores', viewScores);
router.get('/course/:courseid/modules/:moduleid/assessment/essay/:essayid/submission-status', viewSubmissionStatus);
router.get('/course/:courseid/modules/:moduleid/assessment/essay/:essayid/analytics', viewAnalytics);
router.get('/course/:courseid/modules/:moduleid/assessment/essay/:essayid/scores/view-submitted-essay/:essaysubmissionid', viewSubmittedEssay);
router.post('/course/:courseid/modules/:moduleid/assessment/essay/:essayid/scores/view-submitted-essay/:essaysubmissionid/grade', viewAndGrade);



module.exports = router;