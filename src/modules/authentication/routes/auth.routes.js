
const express = require('express');
const router = express.Router();
const passport = require('passport');
const { verifyToken } = require("../../../middleware/authMiddleware");
const { registerUser, verifyOtp, logoutUser, loginUser, forgotPassword, resetPassword , resendOtp} = require('../controller/auth.controller');
const { generateToken, verifyResetToken } = require('../function/function')

router.get('/', (req, res) => {
    res.send("This is an Auth Route")
})

// router.post('/send-otp', sendOTPController);
router.post('/registerUser', registerUser);
router.post('/verify-otp', verifyOtp);
router.post('/resend-otp', resendOtp);
router.post('/login', loginUser);
router.get('/logout', logoutUser);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);


// Initiate Google OAuth login
router.get('/google', passport.authenticate("google", { scope: ["profile", "email"] }));

// Google OAuth callback with a custom callback to generate JWT
router.get('/google/callback', (req, res, next) => {
    passport.authenticate('google', (err, user, info) => {
        if (err || !user) {
            return res.redirect('http://localhost:5173/login');
        }
        console.log(`/google/callback route : ${user}`)
        generateToken(res, user);
        return res.redirect('http://localhost:5173/dashboard');
    })(req, res, next);
});

// Route to confirm login (manual or OAuth)
router.get('/check', verifyToken, (req, res) => {
    if (req.user) {
        res.status(200).json({ msg: 'User login success', user: req.user });
    } else {
        res.status(401).json({ msg: 'Unauthorized' });
    }
});

module.exports = router;