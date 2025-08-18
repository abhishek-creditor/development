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

module.exports = {
    findUserData,
}