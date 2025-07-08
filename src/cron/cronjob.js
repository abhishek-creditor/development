// src/cron/deleteCron.js
const cron = require("node-cron");
const deleteOldMessages = require("../scripts/deleteOldUnpinnedMessages");

cron.schedule("*/2 * * * *", async () => {
  console.log("⏳ Running cron job to delete old unpinned messages...");
  await deleteOldMessages();
});
