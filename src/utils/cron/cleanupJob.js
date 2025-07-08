const cron = require('node-cron');
const { deleteOldRecords } = require('../services/cleanupService');

const cleanupJob = () => {
  cron.schedule('0 0 * * 0', async () => { // Every Sunday at midnight
    console.log('Running cleanup job...');
    await deleteOldRecords();
  });
};

module.exports = cleanupJob;
