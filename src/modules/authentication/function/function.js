const { text } = require('express');
const OTP = require('../../../model/OTP');
const nodemailer = require('nodemailer');
const jwt = require("jsonwebtoken");

const generateOtp = async (email) => {

    const otp = Math.floor(1000 + Math.random() * 9000).toString();
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);
    await OTP.deleteOne({ email });
    await OTP.create({ email, otp, expiresAt });
    return otp; 
  };
  
const sendOTP = async (email, otp) => {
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
        subject: `OTP Verification`,
        text: `Hello there \n Your OTP code is ${otp}. It will be expire in 5 minutes.`
    };

    await transporter.sendMail(mailOptions)
}

// Middleware to clear token (logout)
const clearToken = (res) => {
    res.clearCookie("token", {
        httpOnly: true,
        secure: false, //will be changed to true in production with https
        sameSite: "Lax",
    });
};

// Middleware to generate access token
const generateToken = (res, user) => {

    const expiresIn = 30 * 24 * 60 * 60; // 30 days in seconds
    const expiresAt = new Date(Date.now() + expiresIn * 1000); // Convert to milliseconds

    const payload = {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
    };

    console.log();
    

    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: expiresIn});

    console.log(token);
    

    // Set token in cookie
    res.cookie("token", token, {
        httpOnly: true, // Prevents client-side JS access
        secure: false, // Only sends cookie over HTTPS in production
        expires : expiresAt
    });
    return;
};



module.exports = { generateOtp, sendOTP, clearToken, generateToken};