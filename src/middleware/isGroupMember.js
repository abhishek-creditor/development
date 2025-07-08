const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const isGroupMember = async (req, res, next) => {
  try {
    const user_id = req.user.id;
    const group_id = req.body.group_id || req.params.group_id;

    if (!group_id) {
      return res.status(400).json({ message: 'Group ID is required' });
    }

    const member = await prisma.group_member.findFirst({
      where: { user_id, group_id },
    });

    if (!member) {
      return res.status(403).json({ message: 'Access denied: Not a group member' });
    }

    next();
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = isGroupMember;
