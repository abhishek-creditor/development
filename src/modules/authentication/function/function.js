const nodemailer = require('nodemailer');
const jwt = require("jsonwebtoken");
const redisClient = require("../../../config/Redis");



const sendOTP = async (email, otp, subject, text) => {
    const transporter = nodemailer.createTransport({
        service: 'gmail',
        secure: true,
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
        }
    });

    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: email,
        subject: subject || `OTP Verification`,
        text: text || `Hello there \n Your OTP code is ${otp}. It will be expire in 5 minutes.`
    };

    await transporter.sendMail(mailOptions)
}

const clearToken = (res) => {
    res.clearCookie("token", {
        httpOnly: true,
        secure: false, //will be changed to true in production with https
        sameSite: "Lax",
    });
};

const generateToken = (res, user) => {

    const expiresIn = 30 * 24 * 60 * 60; // 30 days in seconds
    const expiresAt = new Date(Date.now() + expiresIn * 1000); // Convert to milliseconds

    const payload = {
        id: user.id,
        first_name: user.first_name,
        last_name: user.last_name,
        email: user.email,
        phone: user.phone,
        gender: user.gender
    };


    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: expiresIn});

    console.log(token);
    

    // Set token in cookie
    res.cookie("token", token, {
        httpOnly: true, // Prevents client-side JS access
        secure: false, // Only sends cookie over HTTPS in production
        expires: expiresAt
    });
    return;
};

const verifyResetToken = (req, res, next) => {
    const token = req.headers['reset-token']; // Get token from headers

    if (!token) {
        return res.status(401).json({ message: 'Token is required' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.email = decoded.email; // Attach email to request
        next();
    } catch (error) {
        return res.status(400).json({ message: 'Invalid or expired token' });
    }
};


const storeOTP = async (key, otp, ttl = 180) => {
  try {
    await redisClient.setex(`otp:${key}`, ttl, otp);
    console.log(`OTP stored for ${key}`);
  } catch (error) {
    console.error("Error storing OTP:", error);
  }
};


const getOTP = async (key) => {
  try {
    return await redisClient.get(`otp:${key}`);
  } catch (error) {
    console.error("Error retrieving OTP:", error);
    return null;
  }
};


const deleteOTP = async (key) => {
  try {
    await redisClient.del(`otp:${key}`);
    console.log(`OTP deleted for ${key}`);
  } catch (error) {
    console.error("Error deleting OTP:", error);
  }
};

module.exports = { storeOTP, getOTP, deleteOTP };




module.exports = {sendOTP, clearToken, generateToken, verifyResetToken , storeOTP, getOTP, deleteOTP};