const userCourseDao = require("../../dao/user/userCourse")
const { successResponse, errorResponse } = require('../../utils/apiResponse');
const {saveAssignmentSubmission} = require('../../dao/user/AssignmentSubmission');

const submitAssignment = async(req, res)=>{
     try{
        let assignmentid = req.params.id;
        let url = req.body.url;
        let userid = req.user.id;

        if(!url){
          return errorResponse(req, res, 500, "Url of assignment not defined");
        }

        await saveAssignmentSubmission(assignmentid, url , userid);

        return successResponse(req, res, url , 200, "Assignment submitted sucessfully");
     }
     catch(err){
        console.log("Error in submitting the assignment" , err);
        errorResponse(req, res, 500, "server error");
     }
        

}


module.exports = {submitAssignment};