const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const { v4: uuidv4 } = require('uuid');

exports.addMember = async ({ user_id, group_id, role }) => {
  return await prisma.group_member.create({
    data: {
      id: uuidv4(),
      user_id,
      group_id,
      role
    }
  });
};

exports.removeMember = async ({ user_id, group_id }) => {
  return await prisma.group_member.delete({
    where: {
      user_id_group_id: {
        user_id,
        group_id
      }
    }
  });
};

exports.getMembersByGroup = async (group_id) => {
  return await prisma.group_member.findMany({
    where: { group_id },
    include: {
      users: true
    }
  });
};
