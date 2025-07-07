// src/cron/deleteCron.js

const cron = require("node-cron");
const deleteOldMessages = require("./deleteOldUnpinnedMessages");

// Runs every day at 12:00 AM
cron.schedule("0 0 * * *", async () => {
  console.log("🔁 Running daily cron job: Delete old unpinned messages");
  await deleteOldMessages();
});
