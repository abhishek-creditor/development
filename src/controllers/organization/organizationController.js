const OrganizationDao = require("../../dao/organization/organizationDao");
const { successResponse, errorResponse } = require("../../utils/apiResponse.js");
const messages = require('../../utils/messages');

const createOrg = async(req,res)=>{
    try{
        const orgData  = req.body;
        const data = await OrganizationDao.createOrganization(orgData);
        return successResponse(req,res,data,201,messages.CREATE_ORG);
    }
    catch(err){
    
        return errorResponse(req,res,500,messages.SERVER_ERROR)
    }
}



const deleteOrganization = async(req,res)=>{
    try{
        const id = req.params.id;
        if(!id){
            return errorResponse(req, res, 400, messages.ORG_ID_REQUIRED);
        }
        await OrganizationDao.deleteOrganization(id);
        return successResponse(req,res,null,200,messages.DELETE_ORG);
    }
     catch(err){
        return errorResponse(req,res,500,messages.SERVER_ERROR)
    }
}


const updateOrganization = async(req,res)=>{
    try{
         const id = req.params.id;
         const data = req.body;   
        if(!id){
            return errorResponse(req, res, 400, messages.ORG_ID_REQUIRED);
        }
        const updateOrg = await OrganizationDao.updateOrganization(id,data);
        return successResponse(req,res,updateOrg,200,messages.ORG_UPDATE);
    }
     catch(err){
        return errorResponse(req,res,500,messages.SERVER_ERROR)
    }
}



const getOrgById = async (req,res)=>{
    try{
        const id= req.params.id;
        if(!id){
            return errorResponse(req, res, 400, messages.ORG_ID_REQUIRED);
        }
        const org = await OrganizationDao.getOrganizationById(id);
        return successResponse(req,res,org,200,"error");
    }
     catch(err){
        return errorResponse(req,res,500,messages.SERVER_ERROR)
    }
}



const changeStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  try {
    const org = await OrganizationDao.updateStatusOrg(id, status);
    return successResponse(req,res,org,200,messages.ORG_STATUS_CHANGED);
  }  catch(err){
        return errorResponse(req,res,500,messages.SERVER_ERROR)
    }
};



const getAllOrg = async (req,res)=>{
    try{
        const org = await OrganizationDao.getAllOrganization();

        const perc = org.count * 100 / org.total;

        return successResponse(req,res,org,200,messages.ALL_ORG);
    }
     catch(err){
        console.log('error', err);
        return errorResponse(req,res,500,messages.SERVER_ERROR)
    }
}


const countAllOrg = async (req, res) => {
  try {
    
    const { totalOrganizations, thisMonthCount } = await OrganizationDao.countOrganization();

    const percentAdded =
      totalOrganizations === 0
        ? 0
        : (thisMonthCount / totalOrganizations) * 100;

    const formattedPercent = `+${percentAdded.toFixed(1)}% added this month`;

    return successResponse(req, res, {
      totalOrganizations,
      thisMonthCount,
      percentAdded: formattedPercent,
    }, 200, messages.ORG_COUNT);
  } catch (err) {
    console.error(err);
    return errorResponse(req, res, 500, messages.SERVER_ERROR);
  }
};


const countAllUsers = async (req, res) => {
  try {
    
    const { totalUsers, thisMonthCount } = await OrganizationDao.countUsers();

    const percentAdded =
      totalUsers === 0
        ? 0
        : (thisMonthCount / totalUsers) * 100;

    const formattedPercent = `+${percentAdded.toFixed(1)}% added this month`;

    return successResponse(req, res, {
      totalUsers,
      thisMonthCount,
      percentAdded: formattedPercent,
    }, 200, messages.ORG_COUNT);
  } catch (err) {
    console.error(err);
    return errorResponse(req, res, 500, messages.SERVER_ERROR);
  }
};

const getActiveUsers = async (req, res) => {
  try {
    const { currentActiveUsers, previousActiveUsers } = await OrganizationDao.countActiveUsers();

    const growth =
      previousActiveUsers === 0
        ? 0
        : ((currentActiveUsers - previousActiveUsers) / previousActiveUsers) * 100;

    const growthRate = `${growth >= 0 ? '+' : ''}${growth.toFixed(1)}% from last month`;

    return successResponse(req, res, {
      activeUsers: currentActiveUsers,
      growthRate,
    }, 200, messages.ACTIVE_USERS_30D);
  } catch (err) {
    console.error(err);
    return errorResponse(req, res, 500, messages.SERVER_ERROR);
  }
};

module.exports = 
{
    createOrg,
    deleteOrganization,
    updateOrganization,
    getOrgById,
    changeStatus,
    getAllOrg,
    countAllOrg,
    countAllUsers,
    getActiveUsers,
}