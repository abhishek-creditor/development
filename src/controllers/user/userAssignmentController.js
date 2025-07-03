const userCourseDao = require("../../dao/user/userCourse")
const { successResponse, errorResponse } = require('../../utils/apiResponse');
const {getAllAssignment, getAssignment,getAssignmentQuestions, saveAssignmentSubmission} = require('../../dao/user/userAssignmentDao');

const showAllAssignment = async(req, res)=>{
   try{
   let moduleid = req.params.moduleid;
   let allAssignments = await getAllAssignment(moduleid);
   return successResponse(req, res, allAssignments, 200, "All Assignment are sent successfully ");
   }
   catch(err){
      console.log("Error in getting all the assignment" , err);
      return errorResponse(req, res, 500, "Error in getting assignment"); 
   }

}
const ShowIndividualAssignment = async(req, res)=>{
   try{
   let assignmentid = req.params.assignmentid;
   let assignment = await getAssignment(assignmentid);
   return successResponse(req, res, assignment, 200, " Individual Assignment is sent");
   }
   catch(err){
      console.log("Error in getting individual assignment" , err);
      return errorResponse(req, res, 500, "server error in getting individual assignment");
   }
   
}

const showAssignmentQuestions = async(req, res)=>{
   try{
   let assignmentid = req.params.assignmentid;
   let assignmentQuestions = await getAssignmentQuestions(assignmentid);
   return successResponse(req, res , assignmentQuestions, 200, "All assignment questions are sent");
   }
   catch(err){
      console.log("Error in getting assignment questions" , err);
      return errorResponse(req, res, 500, "server error in getting assignment questions");
   }
   
}

const submitAssignment = async(req, res)=>{
     try{
        let assignmentid = req.params.assignmentid;
        let Url = req.body.url;
        let additional_notes = req.body.additional_notes;
        let userid = req.user.id;

        //this thing will be changed later
         let {score , feedback} = req.body;

        console.log(userid);
        
        if(!Url){
          return errorResponse(req, res, 500, "Url of assignment not defined");
        }

        await saveAssignmentSubmission(assignmentid, Url ,additional_notes, userid, score , feedback);

        return successResponse(req, res, Url , 200, "Assignment submitted sucessfully");
     }
     catch(err){
        console.log("Error in submitting the assignment" , err);
        errorResponse(req, res, 500, "server error");
     }
}






module.exports = {showAllAssignment,ShowIndividualAssignment,showAssignmentQuestions,submitAssignment};