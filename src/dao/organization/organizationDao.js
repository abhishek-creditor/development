const prisma = require('../../config/prismaClient');
const {
  createOrganizationSchema
} = require('../../validator/organizationValidate');


const safeJson = (data) => {
  return JSON.parse(
    JSON.stringify(data, (_, value) =>
      typeof value === 'bigint' ? value.toString() : value
    )
  );
};

const createOrganization = async (data) => {
  try {

      const { error, value } = createOrganizationSchema.validate(data, { abortEarly: false });

  if (error) {

    throw new Error(`Validation failed: ${error.details.map(d => d.message).join(', ')}`);
  }
    const org = await prisma.organizations.create({
      data: {
        name: value.name,
        description: value.description,
        created_by: data.created_by,
        annual_price: value.annual_price,
        monthly_price: value.monthly_price,
        credit: value.credit,
        logo_url: value.logo_url,
        status: value.status,
        storage_limit: value.storage_limit,
        user_limit: value.user_limit,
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


module.exports={
    createOrganization,
    deleteOrganization,
    updateOrganization,
    getOrganizationById,
    updateStatusOrg,
    getAllOrganization
}
