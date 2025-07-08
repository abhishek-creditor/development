const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const { v4: uuidv4 } = require('uuid');

exports.createResource = async (data) => {
  return await prisma.group_resource.create({
    data: {
      id: uuidv4(),
      ...data
    },
  });
};

exports.getGroupResources = async (group_id) => {
  return await prisma.group_resource.findMany({
    where: { group_id },
    orderBy: { created_at: 'desc' },
  });
};

exports.deleteResource = async (id) => {
  return await prisma.group_resource.delete({
    where: { id },
  });
};
