const prisma = require('../../config/prismaClient');


const safeJson = (data) => {
  return JSON.parse(
    JSON.stringify(data, (_, value) =>
      typeof value === 'bigint' ? value.toString() : value
    )
  );
};

const createOrganization = async (data) => {
  try {
    const org = await prisma.organizations.create({
      data: {
        name: data.name,
        description: data.description,
        created_by: data.created_by,
        annual_price: data.annual_price,
        monthly_price: data.monthly_price,
        credit: data.credit,
        logo_url: data.logo_url,
        status: data.status,
        storage_limit: data.storage_limit,
        user_limit: data.user_limit,
      },
    });
    return safeJson(org);
  } catch (err) {
    throw new Error(`Error creating organization: ${err.message}`);
  }
}
const deleteOrganization = async(id) =>{
    try{
        const deletedorg = await prisma.organizations.delete({
            where:{id:id},
        })
        return safeJson(deletedorg);
    }
      catch (err) {
    throw new Error(`Error delete organization: ${err.message}`);
  }

}

const updateOrganization = async(id,data)=>{
    try{
        const updateorg = await prisma.organizations.update({
           where:{id},
           data:data,
        })
        return safeJson(updateorg);
    }
       catch (err) {
    throw new Error(`Error update organization: ${err.message}`);
  }
}

const updateStatusOrg = async(id,status) =>{
    try{
          const updatestatus = await prisma.organizations.update({
           where:{id},
           data:{status},
           select:{
                   id: true,
                   name: true,
                   status: true,
                   updated_at: true,
           }
        })
        return safeJson(updatestatus);
        
    }
        catch (err) {
    throw new Error(`Error update organization: ${err.message}`);
  }
}

const getOrganizationById = async(id) =>{
    try{
        const findorg = await prisma.organizations.findUnique({
            where:{id:id}
        })
        return safeJson(findorg)
    }
         catch (err) {
    throw new Error(`Error to find  organization: ${err.message}`);
  }
}

const getAllOrganization = async(id) =>{
    try{
        const findAllorg = await prisma.organizations.findMany({
          where : {
            id : id,
      }
        })
        return safeJson(findAllorg)
    }
         catch (err) {
    throw new Error(`Error to find  organization: ${err.message}`);
  }
}

const findAllNullOrgUsers = async() => {
   return await prisma.users.findMany({
    where: {organization_id: null}
   });
}

const updateOrgUsers = async(user_ids, organization_id) => {
  return await prisma.users.updateMany({
    where: {
      id: { in: user_ids },
      organization_id: null
    },
    data: {
      organization_id: organization_id
    }
   });
}

module.exports={
    createOrganization,
    deleteOrganization,
    updateOrganization,
    getOrganizationById,
    updateStatusOrg,
    updateOrgUsers,
    getAllOrganization,
    findAllNullOrgUsers,
}
