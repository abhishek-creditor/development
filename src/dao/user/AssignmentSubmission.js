const prisma = require("../../config/prismaClient");

const saveAssignmentSubmission = async (assignmentid, url , userid) => {
    return await prisma.AssignmentSubmission.create({
      data : {
        assignmentId : assignmentid,
        Url : url,
        studentId: userid
      },
    });
  };


module.exports = {saveAssignmentSubmission};