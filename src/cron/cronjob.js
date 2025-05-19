//initialization of cron job
let { Notify, sendProgressReport, housekeeping, sampleJobScheduler} = require('./jobs/job.js');


Notify();
sendProgressReport();
housekeeping();
sampleJobScheduler();
