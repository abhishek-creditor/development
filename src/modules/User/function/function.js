const OTP = require('../../../model/OTP');
const nodemailer = require('nodemailer');
const jwt = require("jsonwebtoken");

  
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



module.exports = {sendOTP};