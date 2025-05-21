const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function createContactMessage(data) {
  return await prisma.contactus.create({ data });
}

async function getAllMessages() {
  return await prisma.contactus.findMany({ orderBy: { created_at: 'desc' } });
}

module.exports = {
  createContactMessage,
  getAllMessages,
};
cd