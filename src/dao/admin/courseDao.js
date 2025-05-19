const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const createCourse = async (courseData) => {
  return await prisma.courses.create({ data: courseData });
};

const getCourses = async () => {
  return await prisma.courses.findMany({
    where: { deleted_at: null },
    orderBy: { created_at: 'desc' },
  });
};

const getCourseById = async (id) => {
  return await prisma.courses.findUnique({
    where: { id },
  });
};

const createModule = async (data) => {
    return await prisma.modules.create({
      data,
    });
  };
  

module.exports = {
  createCourse,
  getCourses,
  getCourseById,
  createModule
};
