const prisma = require('../../config/prismaClient');

const getAllConsultations = async() => {
  return prisma.consultation.findMany({
        include: {user:true , pricing: true},
        orderBy : {created_at: "desc"}
    });
};

const getConsultationsByUser = async(userId) => {
   return prisma.consultation.findMany({
    where: {user_id : userId},
    include : {pricing: true},
    orderBy : {created_at : desc}
   });
};

const updateConsultationStatus = async(consultationId, status) => {
   return prisma.consultation.update({
    where :{consultationId: true},
    data : {status}
   });
};

const deleteConsultation = async(consultationId)=> {
    return prisma.consultation.delete({
        where: {consultationId: true}
    });
};

module.exports = {
    getAllConsultations,
    getConsultationsByUser,
    updateConsultationStatus,
    deleteConsultation
}
