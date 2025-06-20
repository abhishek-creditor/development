const express = require("express");
const router = express.Router();
const passport = require("passport");
// Correct import of auth controller functions
const {
  registerUser,
  verifyOtp,
  resendOtp,
  loginUser,
  logoutUser,
  forgotPassword,
  resetPassword,
} = require("../../controllers/auth/auth.controller");
// 🔐 Auth routes
router.post("/registerUser", registerUser);
router.post("/verify-otp", verifyOtp);
router.post("/resend-otp", resendOtp);
router.post("/login", loginUser);
router.get("/logout", logoutUser);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);

// 🔗 Google OAuth routes
router.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

router.get("/google/callback", (req, res, next) => {
  passport.authenticate("google", (err, user, info) => {
    if (err || !user) {
      return res.redirect("http://localhost:3000/auth?mode=login");
    }
    // generateToken should be called inside the controller or here if imported
    // Assuming you have generateToken imported or handled here:
    // generateToken(res, user);
    // For now, just redirect after successful auth:
    return res.redirect("http://localhost:3000/home");
  })(req, res, next);
});

// 🔎 Check login status
router.get("/check", (req, res) => {
  if (req.user) {
    res.status(200).json({
      success: true,
      user: req.user,
      message: "User login success",
    });
  } else {
    res.status(401).json({
      success: false,
      message: "Unauthorized",
    });
  }
});

module.exports = router;
