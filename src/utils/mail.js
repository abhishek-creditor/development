const nodemailer = require("nodemailer");
// const config = require("../config/config");
require('dotenv').config();


const smtpConfig = {
  host: "smtp.gmail.com", //config.EMAIL_SERVER_HOST,
  port: 465,
  secure: true,
  auth: {
    user: "zubair01rke@gmail.com", //config.EMAIL_SERVER,
    pass: "wbzifbkpvwhpkdxs"    // config.EMAIL_SERVER_PASSWORD,
  },
};

const transporter = nodemailer.createTransport(smtpConfig);

const sendMail = async function (emailTo,emailSubject,emailBody,Attachment = {}) {
  try {
    const mailOptions = {
      from: "zubair01rke@gmail.com", //config.EMAIL_SERVER,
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
      from: "zubair01rke@gmail.com", // config.EMAIL_SERVER,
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