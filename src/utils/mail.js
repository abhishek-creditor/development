const nodemailer = require("nodemailer");
<<<<<<< HEAD
// const config = require("../config/config");
require('dotenv').config();


const smtpConfig = {
  host: "smtp.gmail.com", //config.EMAIL_SERVER_HOST,
  port: 465,
  secure: true,
  auth: {
    user: "zubair01rke@gmail.com", //config.EMAIL_SERVER,
    pass: "wbzifbkpvwhpkdxs"    // config.EMAIL_SERVER_PASSWORD,
=======
// const config = require("../config/");
require("dotenv").config();

const smtpConfig = {
  // host: process.env.EMAIL_SERVER_HOST,#
  service: "gmail",
  port: 465,
  secure: true,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
>>>>>>> 2f3698f136cb4b358b2f5b976cd7ef9375a53615
  },
};

const transporter = nodemailer.createTransport(smtpConfig);

const sendMail = async function (emailTo,emailSubject,emailBody,Attachment = {}) {
  try {
    const mailOptions = {
<<<<<<< HEAD
      from: "zubair01rke@gmail.com", //config.EMAIL_SERVER,
=======
      from: process.env.EMAIL_USER,
>>>>>>> 2f3698f136cb4b358b2f5b976cd7ef9375a53615
      to: emailTo,
      subject: emailSubject,
      text: emailBody,
    };
    if (Attachment) {
      // mailOptions.attachments = [Attachment];
    }
    return await transporter.sendMail(mailOptions);
  } catch (error) {
    console.log("Unable to trigger sending email" ,error);
    throw error;
  }
};

const sendMailToMultiUsers = async function (emailTo,emailSubject,emailBody,Attachment = {}) {
  try {
    const mailOptions = {
<<<<<<< HEAD
      from: "zubair01rke@gmail.com", // config.EMAIL_SERVER,
=======
      from: process.env.EMAIL_USER,
>>>>>>> 2f3698f136cb4b358b2f5b976cd7ef9375a53615
      to: emailTo.join(', '),
      subject: emailSubject,
      text: emailBody,
    };
    if (Attachment) {
      mailOptions.attachments = [Attachment];
    }

    return await transporter.sendMail(mailOptions);
  } catch (error) {
    console.log("Unable to trigger sending email" ,error);
    throw error;
  }
};

module.exports = { sendMail,sendMailToMultiUsers };