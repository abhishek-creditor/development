const cron = require('node-cron');
const { sendPendingEmails } = require('../services/emailService');

const emailJob = () => {
  cron.schedule('0 9 * * *', async () => { // Every day at 9 AM
    console.log('Running email job...');
    await sendPendingEmails();
  });
};

module.exports = emailJob;
