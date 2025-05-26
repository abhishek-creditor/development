const express = require('express');
const router = express.Router();
const { verifyToken } = require('../../middleware/authMiddleware');
const { 
  getUserProfile,
  updateUserProfile, 
  emailUpdate, 
  verifyEmail, 
  updateProfileImage 
} = require('../../controllers/user/userProfileController');
<<<<<<< HEAD
const upload = require('../../middleware/uploadMiddleware');
=======
const { uploadMiddleware } = require('../../middleware/uploadMiddleware');
>>>>>>> 5141074c6c8c41005bf9694b0bf2f5922952b918
const { getMyCourses, getMyCourseById } = require('../../controllers/user/userCourseController');


// Apply auth middleware to all routes
router.use(verifyToken);

// Profile routes
router.get('/getUserProfile', getUserProfile);
router.put('/updateUserProfile', updateUserProfile);
router.post('/emailUpdate', emailUpdate);
router.post('/verifyEmail', verifyEmail);
<<<<<<< HEAD
router.post('/updateProfileImage', upload.single('image'), updateProfileImage);
=======
router.post('/updateProfileImage', uploadMiddleware, updateProfileImage);
>>>>>>> 5141074c6c8c41005bf9694b0bf2f5922952b918

// Course Routes
router.get('/getMyCourses', getMyCourses);
router.get('/getMyCourseById', getMyCourseById)

module.exports = router;