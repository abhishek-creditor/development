// src/helpers/email/mail.js

const nodemailer = require("nodemailer");
require("dotenv").config();

// SMTP transporter configuration for Gmail
const smtpConfig = {
  host: 'smtp.gmail.com',
  port: 465,
  secure: true, // SSL
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
};

const transporter = nodemailer.createTransport(smtpConfig);

// Generic sendMail function
const sendMail = async (emailTo, emailSubject, emailBody, Attachment = null) => {
  const mailOptions = {
    from: `"Athena LMS" <${process.env.EMAIL_USER}>`,
    to: emailTo,
    subject: emailSubject,
    text: emailBody,
  };

  if (Attachment) {
    mailOptions.attachments = [Attachment];
  }

  try {
    return await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error("❌ Unable to send email:", error);
    throw error;
  }
};

// Send to multiple recipients
const sendMailToMultiUsers = async (emailList, emailSubject, emailBody, Attachment = null) => {
  const mailOptions = {
    from: `"Athena LMS" <${process.env.EMAIL_USER}>`,
    to: emailList.join(", "),
    subject: emailSubject,
    text: emailBody,
  };

  if (Attachment) {
    mailOptions.attachments = [Attachment];
  }

  try {
    return await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error("❌ Unable to send email to multiple users:", error);
    throw error;
  }
};

// Send OTP email (fire-and-forget style)
const sendOtpEmail = (email, otpCode) => {
  const subject = "Your OTP Code";
  const body = `Your OTP is ${otpCode}. It will expire in 5 minutes.`;

  // Return promise so caller may await or ignore
  return sendMail(email, subject, body);
};

module.exports = {
  sendMail,
  sendMailToMultiUsers,
  sendOtpEmail,
};
