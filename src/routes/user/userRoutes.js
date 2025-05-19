const express = require('express');
const router = express.Router();
const { verifyToken } = require('../../middleware/authMiddleware');
const { 
  getUserProfile,
  updateUserProfile, 
  emailUpdate, 
  verifyEmail, 
  updateProfileImage 
} = require('../../controllers/user/userController');
const upload = require('../../middleware/uploadMiddleware');

// Apply auth middleware to all routes
router.use(verifyToken);

// Profile routes
router.get('/profile', getUserProfile);
router.put('/profile', updateUserProfile);
router.post('/profile/email/initiate', emailUpdate);
router.post('/profile/email/verify', verifyEmail);
router.post('/profile/image', upload.single('image'), updateProfileImage);

module.exports = router;