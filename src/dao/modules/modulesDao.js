const { url } = require('../../config/cloudinaryConfig');
const prisma = require('../../config/prismaClient');

const createmodule = async(courseid, title, description, order, estimated_duration, module_status, thumbnail, userid)=>{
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
}

const editModule = async(moduleid , title, description, order, estimated_duration, module_status, thumbnail, userid )=>{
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
}


const deleteModule = async(moduleid)=>{
     return await prisma.modules.delete({
      where : {
        id : moduleid
       }
    })
}


const fetchmodule  = async(moduleid)=>{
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
}

const fetchModulesWithResourceUrl = async (courseid) => {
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
};

const fetchPublishedModules = async (courseid) => {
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
};

const  getUserRole = async(userId)=>{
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
}

module.exports = {
   fetchModulesWithResourceUrl, createmodule, editModule , deleteModule, fetchmodule
   , fetchPublishedModules , getUserRole,getUnlockedModulesByUser
};
