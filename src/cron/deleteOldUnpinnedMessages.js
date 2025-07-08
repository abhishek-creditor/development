const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function deleteOldMessages() {
  // 30 days in milliseconds: 30 * 24 * 60 * 60 * 1000
  const oneMonthAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
  console.log("🕒 Checking for messages before:", oneMonthAgo.toISOString());
  const messages = await prisma.groupMessage.findMany({
    where: {
      createdAt: { lt: oneMonthAgo },
      isPinned: false,
    },
  });
  console.log(`🔍 Found ${messages.length} messages to delete.`);
  if (messages.length) {
    const result = await prisma.groupMessage.deleteMany({
      where: {
        createdAt: { lt: oneMonthAgo },
        isPinned: false,
      },
    });

    console.log(`🗑️ ${result.count} unpinned messages deleted.`);
  } else {
    console.log("✅ No old unpinned messages found.");
  }

  await prisma.$disconnect();
}

deleteOldMessages();
