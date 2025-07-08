// src/dao/group_feature/announcement.dao.js
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.createAnnouncement = async (data) => {
  return await prisma.groupAnnouncement.create({ data });
};

exports.getAnnouncementsByGroup = async (group_id) => {
  return await prisma.groupAnnouncement.findMany({
    where: { group_id },
    orderBy: { createdAt: 'desc' }
  });
};

exports.getAnnouncementById = async (id) => {
  return await prisma.groupAnnouncement.findUnique({ where: { id } });
};

exports.deleteAnnouncement = async (id) => {
  return await prisma.groupAnnouncement.delete({ where: { id } });
};
