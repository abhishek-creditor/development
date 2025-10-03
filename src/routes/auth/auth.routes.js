const express = require("express");
const router = express.Router();
const passport = require("passport");
const multer = require('multer');
const upload = multer({ storage: multer.memoryStorage() })
const {generateAccessToken, issueRefreshToken} = require("../../helpers/auth/auth.function");


// const { verifyToken } = require("../../../middleware/authMiddleware");
const {
    registerUser,
    verifyOtp,
    logoutUser,
    loginUser,
    forgotPassword,
    resetPassword,
    resendOtp,
    createUsersByAdmin,
} = require("../../controllers/auth/auth.controller");
const { verifyResetToken } = require("../../helpers/auth/auth.function");
const { refreshTokenHandler } = require('../../controllers/auth/refresh.controller')
const rateLimit = require('../../middleware/rateLimit')



// router.post("/createUserByAdmin",createUsersByAdmin);
router.post('/admin/create-users', upload.single('file'), createUsersByAdmin);

router.post("/registerUser", registerUser);
router.post("/verify-otp", verifyOtp);
router.post("/resend-otp", resendOtp);
router.post("/login", loginUser);
router.get("/logout", logoutUser);
router.post("/forgot-password" , rateLimit('forgot_password', 3, 86400),forgotPassword);
router.post("/reset-password", verifyResetToken, resetPassword);
router.get("/refresh", refreshTokenHandler)


// Google OAuth routes
router.get(
    "/google",
    passport.authenticate("google", { scope: ["profile", "email"] })
);
router.get("/google/callback", async (req, res, next) => {
  passport.authenticate("google", async (err, user, info) => {
    if (err || !user) {
      return res.redirect("http://localhost:3000/auth?mode=login");
    }
    const accessToken = await generateAccessToken({
        id: user.id,
        email: user.email,
        first_name: user.first_name,
        last_name: user.last_name
    });

     await issueRefreshToken(res, { userId: user.id });
    // res.cookie("Access-Token", accessToken, {
    //     httpOnly: true,
    //     secure: true,
    //     sameSite: 'None',
    //     // partitioned: true,
    //     path: '/',
    //   });
    return res.redirect("http://localhost:3000/home");
  })(req, res, next);
});

router.get("/check", (req, res) => {
    if (req.user) {
        res.status(200).json({
            success: true, // Changed from msg to success
            user: req.user,
            message: "User login success", // Renamed msg to message for consistency
        });
    } else {
        res.status(401).json({
            success: false, // Added success: false for consistency
            message: "Unauthorized",
        });
    }
});

module.exports = router;