const prisma = require("../../config/prismaClient");

const getAllAssignment = async(moduleid)=>{
  return await prisma.modules.findUnique({
    where: {
    id : moduleid,
  },
  select : {
    assignment : true,
  },
  })
}

const getAssignment = async (assignmentid)=>{
  return await prisma.assignments.findUnique({
    where : {
      id : assignmentid,
    }
  })
}

const getAssignmentQuestions = async(assignmentid)=>{
  return await prisma.assignment_questions.findMany({
        where : {
            assignment_id : assignmentid
        },
        select : {
            question_text : true,
            points : true
        }
  })
}

const saveAssignmentSubmission = async (assignmentid, Url ,additional_notes, userid, score , feedback) => {
    return await prisma.assignment_submission.create({
      data : {
        assignment_id : assignmentid,
        url : Url,
        additional_notes: additional_notes ,
        student_id: userid,
        score : score,
        feedback : feedback,
      },
    });
  };


module.exports = {saveAssignmentSubmission, getAssignment, getAllAssignment, getAssignmentQuestions};