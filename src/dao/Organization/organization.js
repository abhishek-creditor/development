const prisma = require('../../config/prismaClient');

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
    return org;
  } catch (err) {
    throw new Error(`Error creating organization: ${err.message}`);
  }
};
const deleteOrganization = async(id) =>{
    try{
        const deletedorg = await prisma.organizations.delete({
            where:{id},
        })
        return deletedorg;
    }
      catch (err) {
    throw new Error(`Error delete organization: ${err.message}`);
  }

}

const updateOrganization = async(id,data)=>{
    try{
        const updateorg = await prisma.organizations.update({
           where:{id},
           data,
        })
        return updateorg;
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
        return findorg
    }
         catch (err) {
    throw new Error(`Error to find  organization: ${err.message}`);
  }
}


module.exports={
    createOrganization,
    deleteOrganization,
    updateOrganization,
    getOrganizationById,
}
