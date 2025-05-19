const express = require('express');
const router = express.Router();
const { verifyToken } = require('../../middleware/authMiddleware');
const { updateUserProfile, emailUpdate, verifyEmail, updateProfileImage } = require('../../controllers/user/userController');
const upload = require('../../middleware/uploadMiddleware');

// Apply auth middleware
router.use(verifyToken);

// Profile update routes
router.put('/profile', verifyToken, updateUserProfile);
router.post('/profile/imageupdate', verifyToken, upload.single('image'), updateProfileImage);

//Add email update routes
router.post('/profile/email/initiate', verifyToken, emailUpdate);
router.post('/profile/email/verify', verifyToken, verifyEmail);

module.exports = router;