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
        return successResponse(req,res,org,200,messages.ALL_ORG);
    }
     catch(err){
        return errorResponse(req,res,500,messages.SERVER_ERROR)
    }
}



module.exports = 
{
    createOrg,
    deleteOrganization,
    updateOrganization,
    getOrgById,
    changeStatus,
    getAllOrg,
}