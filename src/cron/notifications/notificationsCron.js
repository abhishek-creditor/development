// cron/notificationCleanup.js
const cron = require("node-cron");
const prisma = require('../../config/prismaClient');
cron.schedule("*/30 * * * * *", async () => {
  try {
    const cutoff = new Date(Date.now() - 30 * 1000); // 30 seconds ago

    const deleted = await prisma.notifications.deleteMany({
      where: {
        created_at: { lt: cutoff },
      },
    });

    if (deleted.count > 0) {
      console.log(`Deleted ${deleted.count} notifications older than 30 seconds`);
    }
  } catch (err) {
    console.error("Error deleting notifications:", err);
  }
});
