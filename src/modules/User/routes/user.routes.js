const express = require("express");
const router = express.Router();
// const {getUserById, updateUserProfile, updateEmail, verifyOTP, updatePassword, updateUserProfileImage, uploadeMiddleware} = require('../controller/user.controller');
const { verifyToken } = require('../../../middleware/authMiddleware')
const {getUserById, updateUserProfile, updateUserProfileImage, updateEmail, verifyOTP} = require("../controller/user.controller");


router.use(verifyToken);

router.get('/', getUserById)
// router.get("/", getUserById);
router.patch('/update', updateUserProfile);
router.post('/update-image', updateUserProfileImage);
router.post('/update-email', updateEmail);
router.put('/verify-otp', verifyOTP);
// router.put('/updatePassword/:userId', updatePassword);


module.exports = router;