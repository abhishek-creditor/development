const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.createAnnouncement = async (req, res) => {
  const { group_id, user_id, title, content, media_url } = req.body;
  try {
    const announcement = await prisma.groupAnnouncement.create({
      data: { group_id, user_id, title, content, media_url },
    });
    res.json(announcement);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getAnnouncements = async (req, res) => {
  const { groupId } = req.params;
  try {
    const announcements = await prisma.groupAnnouncement.findMany({
      where: { group_id: groupId },
      include: { user: true },
      orderBy: { createdAt: 'desc' },
    });
    res.json(announcements);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.deleteAnnouncement = async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.groupAnnouncement.delete({ where: { id } });
    res.json({ message: 'Announcement deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
