const { Pricing } = require('aws-sdk');
const prisma = require('../../config/prismaClient');

const getAllWebServices = async() =>{
 return prisma.website_services.findMany({
    include: {user: true , pricing : true},
    orderBy : {created_at:"desc"}
 });
};

const getWebServicesByUSer = async(userId) =>{
    return prisma.website_services.findMany({
    where :{user_id : true},
    include: {pricing: true},
    orderBy: {created_at : "desc"}
    });
};

const updateWebServiceStatus = async (serviceId , status) =>{
 return prisma.website_services.update({
    where :{id: serviceId},
    data: {status}
 });
};

const deleteWebService = async(serviceId) => {
    return prisma.website_services.delete({
        where : {id: serviceId}
    });
};

module.exports = {
    getAllWebServices,
    getWebServicesByUSer,
    updateWebServiceStatus,
    deleteWebService
}