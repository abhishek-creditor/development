const prisma = require('../../config/prismaClient');

const fetchModulesByCourseId = async (courseId) => {
  return await prisma.modules.findMany({
    where: { course_id: courseId },
    orderBy: { order: 'asc' },
    include: {
      course: true,
    },
  });
};


module.exports = {
  fetchModulesByCourseId,
};
