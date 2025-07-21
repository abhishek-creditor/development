const { PrismaClient } = require('@prisma/client');
const { $transaction, course_instructors } = require('../../config/prismaClient');
const prisma = new PrismaClient();
const message = require('../../utils/messages');
const messages = require('../../utils/messages');

const createCourse = async (data) => {
  try{
    const {userId, ...courseData} = data;
    const userExists = await prisma.users.findUnique({ where: { id: userId } });
    if (!userExists) throw new Error('User not found');
    
    const result = await prisma.$transaction(async (prisma) => {
      
      const course = await prisma.courses.create({
        data: {
          ...courseData,
          created_at: new Date(),
          updated_at: new Date(),
          createdBy: userId,
          updatedBy: userId
        }
      })


      await prisma.course_instructors.create({
        data: {
          user_id: userId,
          course_id: course.id,
          isPrimary: true
        }
      })
      return course
    });

    return result;
    
  }
  catch(error){
    console.error('Error creating course or instructor relationship:', error);
    throw new Error('Failed to create course due to an internal error');
  }
}


const grantUserCourseAccess = async (accessData) => {
  try{
    const {course_id, learnerIds} = accessData;

  const learnersArray = Array.isArray(learnerIds) ? learnerIds : [learnerIds];

  const data = learnersArray.map((learnerId) => ({
    user_id: learnerId,
    course_id,
    subscription_start: new Date(),
    status: 'ACTIVE'
  }));

  const result = await prisma.user_course_access.createMany({
    data,
    skipDuplicates: true
  })

  return result
  }
  catch(error) {
    throw new Error(messages.ERROR_ON_ADDING_LEARNER)
  }
};

const addInstructorToCourse = async (data) => {
  try{
    return await prisma.course_instructors.create({data: data})
  }
  catch(error) {
    throw new Error(message.ERROR_ON_ADDING_INSTRUCTOR)
  }
 
}

const addAdminToCourse = async (data) => {
  try{
    return await prisma.course_admins.create({data: data})
  }
  catch(error) {
    throw new Error(message.ERROR_ON_ADDING_ADMIN)
  }
 
}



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
