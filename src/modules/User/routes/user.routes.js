const express = require("express");
const router = express.Router();
const {getUserById, updateUserProfile, updateEmail, verifyOTP, updatePassword} = require('../controller/user.controller');
const { verifyToken } = require('../../../middleware/authMiddleware')

router.get("/:userId", getUserById);
router.put('/update/:userId', updateUserProfile);
router.post('/updateEmail/:userId', updateEmail);
router.put('/verify-otp', verifyToken, verifyOTP);
router.put('/updatePassword/:userId', updatePassword);

module.exports = router;