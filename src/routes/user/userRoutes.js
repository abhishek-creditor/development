const express = require('express');
const router = express.Router();
const { verifyToken } = require('../../middleware/authMiddleware');
const {showAllAssignment,ShowIndividualAssignment,showAssignmentQuestions,submitAssignment} = require('../../controllers/user/userAssignmentController');

const { 
  getUserProfile,
  updateUserProfile, 
  emailUpdate, 
  verifyEmail, 
  updateProfileImage 
} = require('../../controllers/user/userProfileController');
const { uploadMiddleware } = require('../../middleware/uploadMiddleware');
const { getMyCourses, getMyCourseById } = require('../../controllers/user/userCourseController');

const {getAllEssays, ShowIndividualEssay, showEssayTopic, submitEssay } = require('../../controllers/user/userEssayController');

// Apply auth middleware to all routes
router.use(verifyToken);

// Profile routes
router.get('/getUserProfile', getUserProfile);
router.put('/updateUserProfile', updateUserProfile);
router.post('/emailUpdate', emailUpdate);
router.post('/verifyEmail', verifyEmail);
router.post('/updateProfileImage', uploadMiddleware, updateProfileImage);

// Course Routes
router.get('/getMyCourses', getMyCourses);
router.get('/getMyCourseById', getMyCourseById)


// Assignment routes
router.get('/course/:courseid/modules/:moduleid/assessment/assignment/all-assignment', showAllAssignment);
router.get('/course/:courseid/modules/:moduleid/assessment/assignment/:assignmentid/view', ShowIndividualAssignment);
router.get('/course/:courseid/modules/:moduleid/assessment/assignment/:assignmentid/questions', showAssignmentQuestions);
router.post('/course/:courseid/modules/:moduleid/assessment/assignment/:assignmentid/submit', submitAssignment);

//Essay Routes 
router.get('/course/:courseid/modules/:moduleid/assessment/essay/all-essays', getAllEssays);
router.get('/course/:courseid/modules/:moduleid/assessment/essay/:essayid/view', ShowIndividualEssay);
router.get('/course/:courseid/modules/:moduleid/assessment/essay/:essayid/topic', showEssayTopic);
router.post('/course/:courseid/modules/:moduleid/assessment/essay/:essayid/submit', submitEssay);

module.exports = router;