const prisma = require("../../config/prismaClient")

const checkUserRole = async (userId) => {
    //user role identification
    const userRoles = await prisma.user_roles.findMany({
        where: { user_id: userId },
        select: { role: true }
    })
    return userRoles.map(role => role.role)
}

//Get all course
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
                course_status: true,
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
    }
    catch (error) {
        throw new Error(`Error fetching courses: ${error.message}`)
    }
}

//Get courses by id
const getCourseById = async(courseId)=>{
    try{
        return await prisma.courses.findUnique({
            where:{Id:courseId},
            select:{
                id:true,
                title:true,
                description:true,
                thumbnail:true,
                price:true,
                 category: true,
                estimated_duration: true,
                course_status: true,
                created_at: true,
                updated_at: true,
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
}






modules.exports = {
    checkUserRole,
    getAllCourses
}