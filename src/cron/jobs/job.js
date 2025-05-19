const cron = require('node-cron');
let {sendingNotifications, sendingProgress, cleanup , sampleJob } = require('../schedules/schedules.js');

//schedulers 
let Notify = cron.schedule('*/2 * * * * *', sendingNotifications());

let sendProgressReport = cron.schedule('* * * 7 * *', sendingProgress());

let housekeeping = cron.schedule('* * * 30 *', cleanup());

const sampleJobScheduler = () => {
  cron.schedule('*/5 * * * * *', () => { // Runs every 5 seconds
    console.log('Running sample job...');
    sampleJob();  // Your function call (which is inside schedulers.js)
  });
};


module.exports = { Notify, sendProgressReport, housekeeping, sampleJobScheduler};