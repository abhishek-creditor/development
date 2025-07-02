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
  return await prisma.assignments.findUnique({
    where : {
      id : assignmentid
    },
    select :{
      questions : true
    }
  })
}

const saveAssignmentSubmission = async (assignmentid, Url ,additional_notes, userid) => {
    return await prisma.assignmentSubmission.create({
      data : {
        assignment_id : assignmentid,
        url : Url,
        additional_notes: additional_notes ,
        student_id: userid
      },
    });
  };


module.exports = {saveAssignmentSubmission, getAssignment, getAllAssignment, getAssignmentQuestions};