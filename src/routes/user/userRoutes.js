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

const {
  getMyCourses,
  getMyCourseById
} = require('../../controllers/user/userCourseController');

const {
  uploadImageToCloudinary,
  uploadMediaToCloudinary
} = require('../../middleware/uploadMiddleware');

// 🔐 Apply auth middleware to all routes below
router.use(verifyToken);

// ✅ Profile Routes
router.get('/getUserProfile', getUserProfile);
router.put('/updateUserProfile', updateUserProfile);
router.post('/emailUpdate', emailUpdate);
router.post('/verifyEmail', verifyEmail);
router.post('/updateProfileImage', uploadImageToCloudinary, updateProfileImage);

// ✅ Course Routes
router.get('/getMyCourses', getMyCourses);
router.get('/getMyCourseById', getMyCourseById);

// ✅ Group Chat Media Upload Route (Cloudinary)
router.post('/upload', uploadMediaToCloudinary, (req, res) => {
  if (!req.file || !req.file.path) {
    return res.status(400).json({ error: 'File upload failed' });
  }

  res.status(200).json({
    message: 'File uploaded successfully',
    url: req.file.path,
  });
});

module.exports = router;
