const express = require("express");
const router = express.Router();
const { verifyToken } = require("../../../middleware/authMiddleware");
const {
  getUserById,
  updateUserProfile,
  updateUserProfileImage,
  updateEmail,
  verifyOTPForEmail,
  passwordUpdate,
} = require("../controller/user.controller");

router.use(verifyToken);

router.get("/", getUserById);
router.patch("/update", updateUserProfile);
router.post("/update/image", updateUserProfileImage);
router.post("/update/email", updateEmail);
router.put("/verify/otp", verifyOTPForEmail);
router.put("/update/password", passwordUpdate);

module.exports = router;
