const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const canDeleteResource = async (req, res, next) => {
  try {
    const resourceId = req.params.id;
    const userId = req.user.id;

    const resource = await prisma.group_resource.findUnique({
      where: { id: resourceId },
    });

    if (!resource) {
      return res.status(404).json({ message: 'Resource not found' });
    }

    if (resource.uploaded_by === userId) {
      return next(); // uploader
    }

    const isAdmin = await prisma.user_roles.findFirst({
      where: {
        user_id: userId,
        role: 'ADMIN',
      },
    });

    if (isAdmin) {
      return next(); // admin
    }

    return res.status(403).json({ message: 'Permission denied to delete this resource' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = canDeleteResource;
