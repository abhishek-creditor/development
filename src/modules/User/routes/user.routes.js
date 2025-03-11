const express = require("express");
const router = express.Router();
const {getUserById, updateUserProfile, updateEmail, verifyOTP, updatePassword, updateUserProfileImage, uploadeMiddleware} = require('../controller/user.controller');
const { verifyToken } = require('../../../middleware/authMiddleware')

router.use(verifyToken);

router.get("/", getUserById);
router.put('/update', updateUserProfile);
router.post('/update-image', updateUserProfileImage);
router.post('/update-email', updateEmail);
router.put('/verify-otp', verifyOTP);
router.put('/updatePassword/:userId', updatePassword);

module.exports = router;