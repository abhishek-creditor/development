const { successResponse, errorResponse } = require('../../utils/apiResponse');
const messages = require('../../utils/messages');
const { uploadToS3 } = require('../../utils/assetsAws');
const {createAndStoreAsset, fetchOrganization, fetchCategory, fetchAssets, createAndStoreOrganization} = require('../../dao/assets/assetsDao');

const createAsset = async(req, res)=>{
    try{
        const userId = req.user.id;
        const file = req.file;
        let {title, description, category_id, organization_id } = req.body;
        const filesize = req.file.size;

        if(!file){
            return errorResponse(req, res, 500, "file is not added completely");
        }

        let fileName = file.originalname;

         const uploadedAsset = await uploadToS3(
         file.buffer,
         fileName,
         file.mimetype,
            {
            'original-name': file.originalname,
            'uploaded-by': userId,
            'upload-date': new Date().toISOString()
            }     
         );
       
         console.log(uploadedAsset.Location);
         let AssetUrl = uploadedAsset.Location;


         let createdAsset = await createAndStoreAsset(title, description, category_id, organization_id, AssetUrl, userId, filesize);
         return successResponse(req, res , createdAsset , 200, messages.ASSET_CREATED_SUCESS );
    }
    catch(err){
    console.log("Error in creating assets ", err);
    return errorResponse(req, res, 500, messages.ERROR_ON_ADDING_ASSETS);
    }
}

    const getAssets = async(req, res)=>{
         try{
            let {organization_id , category_id } = req.body;
            
            if(!organization_id || !category_id){
                return errorResponse(req, res, 500 , "Organization or category is not present");
            }

            const checkOrg = await fetchOrganization(organization_id);
            if (!checkOrg) return errorResponse(req, res, 404, "Organization not found");

            const checkCategory = await fetchCategory(category_id);
            if (!checkCategory) return errorResponse(req, res, 404, "Category not found");

            let Assets = await fetchAssets(organization_id , category_id);

            return successResponse(req, res , Assets , 200, messages.ASSETS_FETCHED_SUCESS );
         }
         catch(err){
            console.log("Error in fetching Assets ", err );
            return errorResponse(req, res, 500, messages.INTERNAL_SERVER_ERROR);
         }   
    }

    const createOrganization = async(req, res)=>{
        try{
            let {name , description} = req.body;
            let userId = req.user.id;

            if(!name){
                return errorResponse(req, res, 500 , "organization name is not valid");
            }

            let createdOrganization = await createAndStoreOrganization(name , description, userId);
            return successResponse(req, res, createdOrganization , 200 , messages.ORGANIZATION_CREATED);
        }
        catch(err){
            console.log("Error in creating organization", err);
            return errorResponse(req, res, 500, messages.INTERNAL_SERVER_ERROR);
        }
    }

    const createcategory = async(req, res)=>{
        try{
            let {name} = req.body;
            let userId = req.user.id;

        }
        catch(err){
            console.log("Error in creating category", err);
            return errorResponse(req, res, 500, messages.INTERNAL_SERVER_ERROR);
        }
    } 


module.exports = {
    createAsset,
    getAssets,
    createcategory,
    createOrganization,
}