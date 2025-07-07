const nodemailer = require("nodemailer");
require("dotenv").config();

const smtpConfig = {

  service: "gmail",
  port: 465,
  secure: true, 
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
};

const transporter = nodemailer.createTransport(smtpConfig);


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
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: emailTo,
      subject: emailSubject,
      text: emailBody,
    };
    if (Attachment) {
    }
    return await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error("❌ Unable to send email:", error);
    throw error;
  }
};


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


const sendOtpEmail = (email, otpCode) => {
  const subject = "Your OTP Code";
  const body = `Your OTP is ${otpCode}. It will expire in 5 minutes.`;

 
  return sendMail(email, subject, body);
};

module.exports = {
  sendMail,
  sendMailToMultiUsers,
  sendOtpEmail,
};
