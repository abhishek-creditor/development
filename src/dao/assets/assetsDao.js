const prisma = require('../../config/prismaClient');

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

const fetchAssets = async(organization_id , category_id) => {
     return await prisma.assets.findUnique({
        where : {
            organization_id : organization_id,
            category_id : category_id,
        }
     })
}

module.exports = {
    createAndStoreAsset,
    fetchOrganization,
    fetchCategory,
    fetchAssets,

}