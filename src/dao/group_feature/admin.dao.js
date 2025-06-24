const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.getAllGroupAdmins = async () => {
  return await prisma.group_member.findMany({
    where: {
      role: 'ADMIN',
    },
    include: {
      users: true,
      groups: true
    }
  });
};
