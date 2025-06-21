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

//Assignment routes 
/*
1-show all assignment 
2-open one assignment 
4-show assignment questions 
4- submit assignment link and additional notes 
*/

router.get('/course/modules/:id/assessment/assignment', showAllAssignment);
router.get('/course/modules/:id/assessment/assignment/:assignmentid', ShowIndividualAssignment);
router.get('/course/modules/:id/assessment/assignment/:assignmentid/questions', showAssignmentQuestions);
router.post('/course/modules/:id/assessment/assignment/:assignmentid/submit', submitAssignment);


module.exports = router;