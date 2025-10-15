const prisma = require('../../config/prismaClient');


const findUserData = async(userId)=>{
    try{
    return await prisma.users.findUnique({
      where: {id : userId},
      select: {
        id: true,
        first_name: true,
        last_name: true,
        email: true,
        phone: true,
        gender: true,
        last_login: true,
        created_at: true,
        updated_at: true,
        image: true,
        dob: true,
        bio: true,
        location: true,
        timezone: true,
        social_handles : true,
        user_roles: {
          select: {role: true}
        }
      }
    });
  }
  catch(err){
    throw new Error(`Error finding user by ID : ${err.message}`)
  }
}

const getAllCompletedCourses = async(userId)=>{
    try{
      return await prisma.user_course_progress.findMany({
        where : {
            user_id : userId,
            completed : true,
        },
        include : {
          course : {
            select : {
              title : true,
              // description : true,
            }
          }
        }
      })
    }
    catch(err){
      throw new Error(`Error getting all completed courses of a user  : ${err.message}`);
    }
}

const getUserAllCourses = async(userId)=>{
    try{
      return await prisma.user_course_access.findMany({
        where : {
            user_id : userId,
            status : "ACTIVE",
        },
        include : {
          course : {
            select : {
              title : true,
              // description : true,
            }
          }
        }
      })
    }
    catch(err){
      throw new Error(`Error getting all enrolled courses of a user  : ${err.message}`);
    }
}

const getCompletedModules = async(userId)=>{
    try{
      return await prisma.user_module_progress.findMany({
        where : {
            user_id : userId,
            completed : true, 
        },
        include : {
          module : {
            select : {
              title : true,
              // description : true,
            }
          }
        }
      })
    }
    catch(err){
      throw new Error(`Error getting all completed modules of a user  : ${err.message}`);
    }
}

const getcompletedQuizzes = async(userId)=>{
    try{
        // Fetch distinct completed quizzes for the user
        const completedQuizzes = await prisma.user_quiz_attempts.findMany({
          where: {
            user_id: userId,
            status: "COMPLETED",
          },
          distinct: ["quiz_id"], // ensures only one row per quiz
          include: {
            quiz: {
              select: {
                id: true,
                title: true,
                type: true,
                max_score: true,
                min_score: true,
                module_id: true,
              },
            },
          },
        });

        // Count of completed quizzes
        const totalCompletedQuizzes = completedQuizzes.length;

        return {totalCompletedQuizzes, completedQuizzes};
    }
    catch(err){
      throw new Error(`Error getting all completed quiz of a user  : ${err.message}`);
    }
}





const getActiveCourses = async()=>{

  let ThirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);

    return await prisma.courses.findMany({
      include : {
        _count : {
          select : {  user_course_access : true  }
        },
        user_course_access : {
          where : {
            user : {
              created_at : {gt : ThirtyDaysAgo }
            }
          },
          include : {
            _count : {
              user : true,
            }
          }
        }
      },
    })
}

const getUnActiveCourses = async()=>{

}

module.exports = {
    findUserData, getAllCompletedCourses, getUserAllCourses, getCompletedModules , getcompletedQuizzes, getActiveCourses, getUnActiveCourses
}