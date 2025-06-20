const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Create a new group message (text, media, or voice)
exports.sendMessage = async (req, res) => {
  const { group_id, sender_id, content, type = 'TEXT', mime_type = null } = req.body;

  if (!group_id || !sender_id || !content) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  try {
    const message = await prisma.groupMessage.create({
      data: {
        group_id,
        sender_id,
        content: content.trim(),
        type: type.toUpperCase(), // 'TEXT' | 'MEDIA' | 'VOICE'
        mime_type,
      },
    });

    res.status(200).json(message);
  } catch (error) {
    console.error("❌ Message send error:", error.message);
    res.status(500).json({ error: error.message });
  }
};

// Fetch all messages for a group
exports.getMessages = async (req, res) => {
  const { groupId } = req.params;

  try {
    const messages = await prisma.groupMessage.findMany({
      where: { group_id: groupId },
      orderBy: { timeStamp: 'asc' },
    });

    res.status(200).json(messages);
  } catch (error) {
    console.error("❌ Fetch messages error:", error.message);
    res.status(500).json({ error: error.message });
  }
};
