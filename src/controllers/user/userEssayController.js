const { fetchAllEssay, fetchEssay, fetchEssayTopic , storeEssaySubmission} = require('../../dao/user/EssayUserDao');
const { successResponse, errorResponse } = require('../../utils/apiResponse');


const getAllEssays = async(req, res)=>{
    try{
        let moduleid = req.params.moduleid;
        let allEssay = await fetchAllEssay(moduleid);
        return successResponse(req, res, allEssay, 200, "All essay data is sent");
    }
    catch(err){
        console.log("Error in fetching All essays data from database",err);
        return errorResponse(req, res, 500, messages.SERVER_ERROR);
    }
}


const ShowIndividualEssay = async(req, res)=>{
    try{
        let essayid = req.params.essayid;
        let essayData = await fetchEssay(essayid);
        return successResponse(req, res, essayData, 200 , "Essay data is sent sucessfully");
    }
    catch(err){
        console.log("Error in fetching essay data from database",err);
        return errorResponse(req, res, 500, messages.SERVER_ERROR)
    }
}


const showEssayTopic = async (req, res)=>{
    try{
        let essayid = req.params.essayid;
        let essayTopic = await fetchEssayTopic(essayid);
        return successResponse(req, res, essayTopic, 200 , "Essay Topic is sent sucessfully");
    }
    catch(err){
        console.log("Error in fetching essay topic from database",err);
        return errorResponse(req, res, 500, messages.SERVER_ERROR)
    }
}

const submitEssay = async (req, res)=>{
    try{
        let essayid = req.params.essayid;
        let text = req.body.text;
        let userid = req.user.id;
        console.log(userid);
        
        if(!text){
          return errorResponse(req, res, 500, "text of essay not defined");
        }

       let storeddata = await storeEssaySubmission(essayid, text , userid);

        return successResponse(req, res, storeddata , 200, "Essay submitted sucessfully");
     }
     catch(err){
        console.log("Error in submitting the Essay" , err);
        errorResponse(req, res, 500, "server error");
     }
}

module.exports  = {getAllEssays, ShowIndividualEssay, showEssayTopic, submitEssay };