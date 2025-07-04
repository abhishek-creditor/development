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
  uploadMiddleware,
  uploadMediaToCloudinary
} = require('../../middleware/uploadMiddleware');
const { getMyCourses, getMyCourseById } = require('../../controllers/user/userCourseController');


// Apply auth middleware to all routes
router.use(verifyToken);


router.get('/getUserProfile', getUserProfile);
router.put('/updateUserProfile', updateUserProfile);
router.post('/emailUpdate', emailUpdate);
router.post('/verifyEmail', verifyEmail);
router.post('/updateProfileImage', uploadMiddleware, updateProfileImage);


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
