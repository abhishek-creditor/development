let {emailJob , progressJob, cleanupJob} = require('./jobs/jobs.js');
const startCronJobs = () => {
  emailJob();
  cleanupJob();
  progressJob();
};
module.exports = {startCronJobs};