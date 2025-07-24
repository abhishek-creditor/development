const { PrismaClient } = require('@prisma/client');
const prisma = require('../../config/prismaClient')

const createCourse = async (courseData) => {
  return await prisma.courses.create({ data: courseData });
};

const grantUserCourseAccess = async (accessData) => {
  return await prisma.user_course_access.create({ data: accessData });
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
  grantUserCourseAccess,
  getCourses,
  getCourseById,
  createModule
};
