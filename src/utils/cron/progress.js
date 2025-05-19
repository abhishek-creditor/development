const cron = require('node-cron');
const { updateProgressStatus } = require('../services/progressService');

const progressJob = () => {
  cron.schedule('*/30 * * * *', async () => { // Every 30 minutes
    console.log('Running progress update job...');
    await updateProgressStatus();
  });
};

module.exports = progressJob;
