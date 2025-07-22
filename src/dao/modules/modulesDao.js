const prisma = require('../../config/prismaClient');

const fetchAllModules = async () => {
  return await prisma.modules.findMany({
    orderBy: { order: 'asc' },
    include: {
      course: true,
      lessons: true,
      quizzes: true,
      user_module_progress: true,
      debates: true,
      assignment: true,
      essay: true,
      resources: true,
    },
  });
};

module.exports = {
  fetchAllModules,
};
