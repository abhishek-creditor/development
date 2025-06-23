const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const { v4: uuidv4 } = require('uuid');

exports.createGroup = async ({ name, description, created_by }) => {
  return await prisma.groups.create({
    data: {
      id: uuidv4(),
      name,
      description,
      created_by
    }
  });
};

exports.getAllGroups = async () => {
  return await prisma.groups.findMany({
    include: {
      group_member: true,
      group_post: true,
      group_message: true
    }
  });
};

exports.getGroupById = async (id) => {
  return await prisma.groups.findUnique({
    where: { id },
    include: {
      group_member: true,
      group_post: true,
      group_message: true
    }
  });
};

exports.deleteGroup = async (id) => {
  return await prisma.groups.delete({
    where: { id }
  });
};
