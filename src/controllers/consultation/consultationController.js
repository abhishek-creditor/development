const consultationDao = require("../../dao/consultation/consultationDao");
const { successResponse } = require("../../utils/apiResponse");
const messages = require("../../utils/messages");

const getAllConsultations = async(req,res)=>{
    try{
        const consultaions = await consultationDao.getAllConsultations();
        res.status({success: true , data:consultaions });
    }
    catch(err){
        res.status(500).json({success : false, message :messages.ERROR_FETCHING_CONSULTATIONS, error :err.message});
    }
 };

 const getConsultationsByUser = async (req, res)=> {
  try{
    const{ userId} = req.params;
    const consultaions = await consultationDao.getConsultationsByUser();
    res.json({success: true ,data: consultaions});
  }
  catch (err){
    res.status(500).json({success : false, message:messages.ERROR_FETCHING_USER_CONSULTATIONS, error: err.message});
  }
 };

 const updateConsultationStatus = async(req,res)=> {
    try{
        const {conultationId} = req.params;
        const{status} = req.body;
        const updated = await consultationDao.updateConsultationStatus(consultationId, status);
        res.json({success: true, message: messages.CONSULTATION_STATUS_UPDATED, data: updated});
    }
    catch(err){
        res.status(500).json({success: false,message: messages.ERROR_UPDATING_CONSULTATION, error:err.message });
    }
 };

 const deleteConsultation = async(req,res) =>{
  try{
    const {consultationId} = req.params;
    await consultationDao.deleteConsultation(consultationId);
    res.json({success: true, message: messages.CONSULTATION_DELETED});
  }
  catch(err){
    res.status(500).json({success:false , message: messages.ERROR_DELETING_CONSULTATION, error: err.message});
  }
 };

 module.exports = {
    getAllConsultations,
    getConsultationsByUser,
    updateConsultationStatus,
    deleteConsultation
 };