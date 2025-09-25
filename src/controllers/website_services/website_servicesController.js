const webServiceDao = require("../../dao/website_service/website_serviceDao");
const messages = require("../../utils/messages");

const getAllWebServices = async(req,res) => {
    try{
        const webServices = await webServiceDao.getAllWebServices();
        res.json({success: true, data:services});
    }
    catch(err){
        res.status(500).json({success:false,message:messages.ERROR_FETCHING_WEB_SERVICES, error: err.message});
    }
};

const getWebServicesByUSer = async(req,res) =>{
    try{
    const {userId} = req.params;
    const services = await webServiceDao.getWebServicesByUSer(userId);
    res.json({success: true,data: services});
    }
    catch(err){
        res.status(500).json({sucess: false, message: messages.ERROR_FETCHING_USER_WEB_SERVICES});
    }
};

const updateWebServiceStatus = async(req,res) =>{
    try{
    const{serviceId} = req.parmas;
    const{status} = req.body;
    const updated = await webServiceDao.updateWebServiceStatus(serviceId,status);
    res.json({success: true,message: messages.WEB_SERVICE_STATUS_UPDATED});
    }
    catch(err){
        res.status(500).json({success:false, message: messages.ERROR_UPDATING_WEB_SERVICE});
    }
};

const deleteWebService = async(req,res) =>{
    try{
        const {serviceId} = req.params;
        await webServiceDao.deleteWebService(serviceId);
        res.json({status:true, message:messages.WEB_SERVICE_DELETED});
    }
    catch(err){
        res.status(500).json({success : false, message:messages.ERROR_DELETING_WEB_SERVICE});
    }
};

module.exports = {
    getAllWebServices,
    getWebServicesByUSer,
    updateWebServiceStatus,
    deleteWebService
};