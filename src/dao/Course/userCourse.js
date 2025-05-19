const prisma = require("../../config/prismaClient")



// Get all published, non-deleted courses (for learners)
const getAllCourses = async () => {
  try {
    return await prisma.courses.findMany({
      where: {
        deleted_at: null,
        course_status: 'PUBLISHED'
      },
      select: {
        id: true,
        title: true,
        description: true,
        thumbnail: true,
        price: true,
        category: true,
        estimated_duration: true,
        created_at: true,
        updated_at: true,
        instructor: {
          select: {
            id: true,
            first_name: true,
            last_name: true
          }
        }
      }
    });
  } catch (error) {
    throw new Error(`Error fetching courses: ${error.message}`);
  }
};

// Get a single published, non-deleted course by ID (for learners)
const getCourseById = async (courseId) => {
  try {
    return await prisma.courses.findFirst({
      where: {
        id: courseId,
        deleted_at: null,
        course_status: 'PUBLISHED'
      },
      select: {
        id: true,
        title: true,
        description: true,
        thumbnail: true,
        price: true,
        category: true,
        estimated_duration: true,
        created_at: true,
        updated_at: true,
        instructor: {
          select: {
            id: true,
            first_name: true,
            last_name: true
          }
        },
        modules: {
          select: {
            id: true,
            title: true,
            description: true,
            order: true
          }
        }
      }
    });
  } catch (error) {
    throw new Error(`Error fetching course: ${error.message}`);
  }
};

module.exports = {
  getAllCourses,
  getCourseById
};