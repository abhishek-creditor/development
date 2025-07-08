const cron = require('node-cron');
let {sendPendingEmails , updateProgressStatus, deleteOldRecords} = require('../schedule/schedule.js');

const emailJob = () => {
  cron.schedule('0 0 2 * * *', async () => { // Every day at 9 AM
    console.log('Running email job...');
    await sendPendingEmails();
  });
};



const progressJob = () => {
  cron.schedule('*/30 * * * *', async () => { // Every 30 minutes
    console.log('Running progress update job...');
    await updateProgressStatus();
  });
};

const cleanupJob = () => {
  cron.schedule('0 0 * * 0', async () => { // Every Sunday at midnight
    console.log('Running cleanup job...');
    await deleteOldRecords();
  });
};

module.exports = {emailJob , progressJob, cleanupJob};

