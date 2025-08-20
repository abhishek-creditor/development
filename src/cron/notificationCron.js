// cron/notificationCleanup.js
const cron = require("node-cron");
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// Run every day at midnight
cron.schedule("0 0 * * *", async () => {
  try {
    const cutoff = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000); // 30 days ago

    const deleted = await prisma.notifications.deleteMany({
      where: {
        created_at: { lt: cutoff },
      },
    });

    if (deleted.count > 0) {
      console.log(`Deleted ${deleted.count} notifications older than 30 days`);
    }
  } catch (err) {
    console.error("Error deleting notifications:", err);
  }
});
