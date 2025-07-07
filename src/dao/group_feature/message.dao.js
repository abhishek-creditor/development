const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const { v4: uuidv4 } = require('uuid');

exports.sendMessage = async ({ group_id, sender_id, content, type, mime_type, is_pinned = false }) => {
  return await prisma.group_message.create({
    data: {
      id: uuidv4(),
      group_id,
      sender_id,
      content,
      type,
      mime_type,
      is_pinned
    }
  });
};

exports.getMessagesByGroup = async (group_id) => {
  return await prisma.group_message.findMany({
    where: { group_id },
    include: {
      sender: true,   // Correct relation
      group: true     // Optional
    },
    orderBy: {
      timeStamp: 'desc'
    }
  });
};
