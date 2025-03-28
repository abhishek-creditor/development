const express = require("express");
const router = express.Router();
const { verifyToken } = require("../../../middleware/authMiddleware");
const {
  updateUserProfile,
  updateUserProfileImage,
  updateEmail,
  verifyOTPForEmail,
  passwordUpdate,
  getUserDetails,
  getUserDetails2
} = require("../controller/user.controller");

router.use(verifyToken);

router.patch("/update", updateUserProfile);
router.post("/update/image", updateUserProfileImage);
router.post("/update/email", updateEmail);
router.put("/verify/otp", verifyOTPForEmail);
router.put("/update/password", passwordUpdate);
router.get("/userDashboard", getUserDetails);
router.get("/get/userdetails", getUserDetails2)

module.exports = router;
