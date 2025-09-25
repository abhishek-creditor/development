const nodemailer = require("nodemailer");
// const config = require("../config/");
const { SESClient, SendEmailCommand } = require('@aws-sdk/client-ses');
require("dotenv").config();

const ses = new SESClient({
  region: process.env.AWS_REGION,
  credentials: {
    accessKeyId: process.env.AWS_SES_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SES_SECRET_ACCESS_KEY
  }
}) 

// const transporter = nodemailer.createTransport(smtpConfig);

const sendMail = async function (emailTo, emailSubject, emailBody, Attachment = {}) {
  try {
    const params = {
      Destination: {
        ToAddresses: Array.isArray(emailTo) ? emailTo : [emailTo],
      },
      Message: {
        Body: {
          Text: { Data: emailBody },
        },
        Subject: { Data: emailSubject },
      },
      Source: process.env.EMAIL_USER, // must be a verified sender in SES
    };

    // Attachments need a different SES API (SendRawEmail), not SendEmail
    if (Attachment && Object.keys(Attachment).length > 0) {
      console.warn("⚠️ Attachments require SendRawEmail, not SendEmail. Ignoring Attachment for now.");
    }

    const result = await ses.send(new SendEmailCommand(params));
    console.log("Email sent:", result.MessageId);
    return result;
  } catch (error) {
    console.error("Unable to trigger sending email:", error);
    throw error;
  }
};


const sendMailToMultiUsers = async function (emailTo, emailSubject, emailBody, Attachment = {}) {
  try {
    const params = {
      Destination: {
        ToAddresses: Array.isArray(emailTo) ? emailTo : [emailTo],
      },
      Message: {
        Body: {
          Text: { Data: emailBody },
        },
        Subject: { Data: emailSubject },
      },
      Source: process.env.EMAIL_USER, // must be verified in SES
    };

    if (Attachment && Object.keys(Attachment).length > 0) {
      console.warn("⚠️ Attachments require SendRawEmail (not SendEmail). Ignoring Attachment for now.");
    }

    const result = await ses.send(new SendEmailCommand(params));
    console.log("Multi-user email sent:", result.MessageId);
    return result;
  } catch (error) {
    console.error("Unable to trigger sending email:", error);
    throw error;
  }
};


module.exports = { sendMail,sendMailToMultiUsers };