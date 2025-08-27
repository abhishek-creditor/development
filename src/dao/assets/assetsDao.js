const prisma = require('../../config/prismaClient');
const {extractS3KeyFromUrl, deleteFromS3} = require('../../utils/s3Utils');

const createAndStoreAsset = async(title, description, category_id, organization_id, AssetUrl, userId, filesize)=>{
    return await prisma.assets.create({
        data : {
            title : title,
            description : description,
            category_id : category_id,
            organization_id : organization_id,
            url : AssetUrl,
            uploaded_by: userId,
            file_size : filesize
        }
    })
}


const fetchOrganization = async(organization_id) => {
    return await prisma.organizations.findUnique({
        where : {
            id : organization_id
        }
    })
}

const fetchCategory = async(category_id)=>{
    return await prisma.asset_category.findUnique({
        where : {
            id : category_id
        }
    })
}

const fetchAllOrganizations = async() => {
    return await prisma.organizations.findMany();
}

const fetchAllCategories = async()=>{
    return await prisma.asset_category.findMany();
}

const fetchAssets = async(organization_id , category_id) => {
     return await prisma.assets.findMany({
        where : {
            organization_id : organization_id,
            category_id : category_id,
        }
     })
}

const fetchGlobalAssets = async()=>{
    return await prisma.assets.findMany();
}


const fetchAllAssetsOfOrganization = async(organization_id)=>{
    return await prisma.assets.findMany({
        where : {
            organization_id : organization_id
        }
    });
}

const createAndStoreOrganization = async(name , description, userId)=>{
    return await prisma.organizations.create({
        data : {
           name : name,
           description : description,
           created_by : userId
        }
    })
}

const createAndStoreCategory = async(name, userId)=> {
    return await prisma.asset_category.create({
        data : {
            name : name,
            created_by : userId
        }
    })
}


const deleteAssetFromDBandAws = async(assetid)=>{
    let deletedAssetfromDB = await prisma.assets.delete({
        where : {
            id : assetid,
        },
    })

    let assetkey = extractS3KeyFromUrl(deletedAssetfromDB.AssetUrl);

    if (assetkey) {
        try {
          await deleteFromS3(assetkey);
        } catch (deleteError) {
          console.log('Failed to delete the asset from aws S3:', deleteError.message);
        }
    }

    return deletedAssetfromDB;
}


const updateAsset = async(assetid , title, description)=>{
    return await prisma.assets.update({
        where : {
            id : assetid,
        },
        data : {
            title : title,
            description : description
        }
    })
}

const updateCategory = async(categoryid, name)=>{
    return await prisma.asset_category.update({
        where : {
            id : categoryid
        },
        data : {
            name : name,
        }
    })
}

const updateOrganization = async(organizationid, name , description)=>{
    return await prisma.organizations.update({
        where : {
            id : organizationid
        },
        data : {
            name : name,
            description : description,
        }
    })
}


const  removecategory = async(categoryid)=>{
    return await prisma.asset_category.delete({
        where : {
            id : categoryid
        }
    })
}

const removeOrganization = async(organizationid)=>{
    return await prisma.organizations.delete({
        where : {
            id : organizationid
        }
    })
}

module.exports = {
    createAndStoreAsset,
    fetchOrganization,
    fetchCategory,
    fetchAllCategories,
    fetchAllOrganizations,
    fetchAssets,
    fetchGlobalAssets,
    fetchAllAssetsOfOrganization,
    createAndStoreOrganization,
    createAndStoreCategory,
    deleteAssetFromDBandAws, 
    updateAsset,
    updateCategory,
    updateOrganization,
    removecategory,
    removeOrganization
}