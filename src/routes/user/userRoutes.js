const express = require('express');
const router = express.Router();
const { verifyToken,accessTo } = require('../../middleware/authMiddleware');
const { getAllUsers } = require('../../controllers/user/userProfileController');
const { updateUsersToInstructor,deleteUser, convertToAdmin, markAttendance} = require("../../controllers/user/userController");
const { getUserProgress } = require('../../controllers/user/userProgressController');

const { 
  getUserProfile,
  updateUserProfile, 
  emailUpdate, 
  verifyEmail, 
  updateProfileImage,
  updateProfileAvatar,
  getProfileAvatar,
  updateProfilePictureS3,
  getUserDetailById
} = require('../../controllers/user/userProfileController');
const { uploadMiddleware } = require('../../middleware/uploadMiddleware');
const { profilePictureUploadMiddleware } = require('../../middleware/profilePictureUpload');
const { getMyCourses, getMyCourseById } = require('../../controllers/user/userCourseController');


// Apply auth middleware to all routes
router.use(verifyToken);

// Profile routes
router.get('/getUserProfile', getUserProfile);
router.get('/getProfileAvatar', getProfileAvatar);
router.get('/profile/:userId', getUserDetailById);
router.put('/updateUserProfile', updateUserProfile);
router.post('/emailUpdate', emailUpdate);
router.post('/verifyEmail', verifyEmail);
router.post('/updateProfileImage', uploadMiddleware, updateProfileImage);
router.post('/updateProfileAvatar', updateProfileAvatar);
router.post('/updateProfilePictureS3', profilePictureUploadMiddleware, updateProfilePictureS3);
router.get('/all', getAllUsers);

// Course Routes
router.get('/getMyCourses', getMyCourses);
router.get('/getMyCourseById', getMyCourseById)


// make instructo
router.post("/make-instructors",accessTo("admin"),updateUsersToInstructor);
router.delete('/:id',accessTo("admin"),deleteUser);
router.put('/convert-to-admin', convertToAdmin);

//user Progress routes
router.get('/dashboard/userProgress', getUserProgress );
router.post('/event/:eventid/markattendance', markAttendance );

module.exports = router;