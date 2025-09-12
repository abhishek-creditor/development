const { url } = require('../../config/cloudinaryConfig');
const prisma = require('../../config/prismaClient');

const createmodule = async(courseid, title, description, order, estimated_duration, module_status, thumbnail, userid)=>{
    try {
      return await prisma.modules.create({
          data : {
            course_id : courseid,  
            title : title,
            description : description,
            order : order,
            estimated_duration : estimated_duration,
            module_status : module_status,
            thumbnail : thumbnail,
            createdBy : userid,
            updatedBy : userid
          }
      })
    } catch (error) {
      throw error
    }
}

const editModule = async(moduleid , title, description, order, estimated_duration, module_status, thumbnail, userid )=>{
  try {
   return await prisma.modules.update({
          where : {
             id : moduleid
          },
          data : {
            title : title,
            description : description,
            order : order,
            estimated_duration : estimated_duration,
            module_status : module_status,
            thumbnail : thumbnail,
            updatedBy : userid
          }
   })
  } catch (error) {
    throw error
  }
}


const deleteModule = async(moduleid)=>{
     try {
       return await prisma.modules.delete({
        where : {
          id : moduleid
         }
      })
     } catch (error) {
       throw error
     }
}


const fetchmodule  = async(moduleid)=>{
  try {
    return await prisma.modules.findUnique({
      where : {
        id : moduleid
      },
      include : {
        resources : {
          select : {
            url : true
          }
      }
      }
    })
  } catch (error) {
    throw error
  }
}

const fetchModulesWithResourceUrl = async (courseid) => {
  try {
    const modules = await prisma.modules.findMany({
      where: { course_id: courseid },
      orderBy: { order: 'asc' },
    });

    const result = [];

    for (const module of modules) {
      const resource = await prisma.resource.findFirst({
        where: { module_id: module.id },
        select: { 
          id : true,
          url: true,
         }
      });

      result.push({
        ...module,
        resource_id : resource?.id || null,
        resource_url: resource?.url || null,
      });
    }

    return result;
  } catch (error) {
    throw error
  }
};

const fetchPublishedModules = async (courseid) => {
  try {
    const modules = await prisma.modules.findMany({
      where: { course_id: courseid, module_status : 'PUBLISHED' },
      orderBy: { order: 'asc' },
    });

    const result = [];

    for (const module of modules) {
      const resource = await prisma.resource.findFirst({
        where: { module_id: module.id },
        select: { 
          id : true,
          url: true,
         }
      });

      result.push({
        ...module,
        resource_id : resource?.id || null,
        resource_url: resource?.url || null,
      });
    }

    return result;
  } catch (error) {
    throw error
  }
};

const getUserRole = async(userId)=>{
<<<<<<< HEAD
    try {
      return await prisma.user_roles.findFirst({
        where : {
          user_id : userId
        },
        select : {
          role : true,
        }
      })
    } catch (error) {
      throw error
    }
=======
    return await prisma.user_roles.findFirst({
      where : {
        user_id : userId
      },
      select : {
        role : true,
      }
    })
};
const getUnlockedModulesByUser = async (userId)=> {
  return prisma.user_module_access.findMany({
    where: { user_id: userId, status: "ACTIVE" },
    include: {
      module: {
        select: {
          id: true,
          title: true,
          description: true,
          order: true,
          course_id: true,
          price: true,
        },
      },
      course: {
        select: {
          id: true,
          title: true,
        },
      },
    },
    orderBy: {
      module_order: "asc",
    },
  });
>>>>>>> 8296ab4b878656cfdd70d718f44bd940b21f48c5
}

module.exports = {
   fetchModulesWithResourceUrl, createmodule, editModule , deleteModule, fetchmodule
   , fetchPublishedModules , getUserRole,getUnlockedModulesByUser
};
