const express = require("express");
const router = express.Router();
const {getUserById, updateUserProfile, updateEmail, verifyOTP, updatePassword} = require('../controller/user.controller');
const { verifyToken } = require('../../../middleware/authMiddleware')

router.use(verifyToken);

router.get("/", getUserById);
router.put('/update/:userId', updateUserProfile);
router.post('/updateEmail', updateEmail);
router.put('/verify-otp', verifyOTP);
router.put('/updatePassword/:userId', updatePassword);

module.exports = router;