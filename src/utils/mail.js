// emailService.js

const sgMail = require('@sendgrid/mail');
require('dotenv').config();

// Load API key from .env
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

/**
 * @param {string} emailTo - Recipient email
 * @param {string} emailSubject - Email subject
 * @param {string} emailBody - Email body (HTML or plain text)
 * @param {object} Attachment - Optional attachment { filename, content, type }
 */
const sendMail = async function (emailTo, emailSubject, emailBody, Attachment = {}) {
  try {
    const msg = {
      to: emailTo,
      from: process.env.EMAIL_USER, // must match verified sender in SendGrid
      subject: emailSubject,
      text: emailBody,  // plain text fallback
      html: emailBody,  // HTML version
    };

    // Handle optional attachment
    if (Attachment && Object.keys(Attachment).length > 0) {
      msg.attachments = [
        {
          content: Attachment.content, // base64 encoded string
          filename: Attachment.filename,
          type: Attachment.type,
          disposition: 'attachment',
        },
      ];
    }

    const result = await sgMail.send(msg);
    console.log("Email sent:", result[0].statusCode);
    return result;
  } catch (error) {
    console.error("Unable to send email:", error.response?.body || error.message);
    throw error;
  }
};

/**
 * @param {string[]} emailTo - Array of recipients
 * @param {string} emailSubject - Email subject
 * @param {string} emailBody - Email body (HTML or plain text)
 * @param {object} Attachment - Optional attachment { filename, content, type }
 */
const sendMailToMultiUsers = async function (emailTo, emailSubject, emailBody, Attachment = {}) {
  try {
    const msg = {
      to: Array.isArray(emailTo) ? emailTo : [emailTo],
      from: process.env.EMAIL_USER,
      subject: emailSubject,
      text: emailBody,
      html: emailBody,
    };

    if (Attachment && Object.keys(Attachment).length > 0) {
      msg.attachments = [
        {
          content: Attachment.content, // base64 encoded string
          filename: Attachment.filename,
          type: Attachment.type,
          disposition: 'attachment',
        },
      ];
    }

    const result = await sgMail.sendMultiple(msg);
    console.log("Multi-user email sent:", result[0].statusCode);
    return result;
  } catch (error) {
    console.error("Unable to send bulk email:", error.response?.body || error.message);
    throw error;
  }
};

module.exports = { sendMail, sendMailToMultiUsers };
