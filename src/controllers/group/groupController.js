const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.createGroup = async (req, res) => {
  const { name, description, created_by } = req.body;
  try {
    const group = await prisma.groups.create({
      data: {
        name,
        description,
        created_by,
        members: {
          create: { user_id: created_by, role: 'ADMIN' },
        },
      },
    });
    res.json(group);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.addMember = async (req, res) => {
  const { group_id, user_id, role = 'MEMBER' } = req.body;
  try {
    const member = await prisma.groupMember.create({
      data: { group_id, user_id, role },
    });
    res.json(member);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getGroupMembers = async (req, res) => {
  const { groupId } = req.params;
  try {
    const members = await prisma.groupMember.findMany({
      where: { group_id: groupId },
      include: { user: true },
    });
    res.json(members);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
