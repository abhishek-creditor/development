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
        const deleteOrg = await OrganizationDao.deleteOrganization(id);
        return successResponse(req,res,deleteOrg,200,messages.DELETE_ORG);
    }
     catch(err){
        return errorResponse(req,res,500,messages.SERVER_ERROR)
    }
}

const updateOrganization = async(req,res)=>{
    try{
        const id= req.params.id;
        if(!id){
            return errorResponse(req, res, 400, messages.ORG_ID_REQUIRED);
        }
        const updateData = req.body;
        const updateOrg = await OrganizationDao.updateOrganization(updateData);
        return successResponse(req,res,200,updateOrg,messages.ORG_UPDATE);
    }
     catch(err){
        return errorResponse(req,res,500,messages.SERVER_ERROR)
    }
}

const getOrgById = async (req,res)=>{
    try{
        const id= req.params.id;
        // if(!id){
        //     return errorResponse(req, res, 400, messages.ORG_ID_REQUIRED);
        // }
        const org = await OrganizationDao.getOrganizationById(id);
        return successResponse(req,res,200,org,"error");
    }
     catch(err){
        console.log("error",err)
        return errorResponse(req,res,500,messages.SERVER_ERROR)
    }
}

const changeStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  try {
    const org = await OrganizationDao.updateStatusOrg(id, status);
    return successResponse(req,res,200,org,messages.ORG_STATUS_CHANGED);
  }  catch(err){
        return errorResponse(req,res,500,messages.SERVER_ERROR)
    }
};

const getAllOrg = async (req,res)=>{
    try{
        const org = await OrganizationDao.getAllOrganization();
        console.log("org",org)
        return successResponse(req,res,200,org,messages.ALL_ORG);
    }
     catch(err){
        console.log("error",err)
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