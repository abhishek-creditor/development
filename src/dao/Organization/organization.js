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


module.exports={
    createOrganization,
}
