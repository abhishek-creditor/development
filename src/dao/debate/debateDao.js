const prisma = require('../../config/prismaClient');
const { v4: uuidv4 } = require('uuid');
//Create Debate
async function createDebate(data) {
    const { title, statement, module_id, total_marks } = data;
    return prisma.debates.create({
        data: { title, statement, module_id, total_marks }
    });
}
//Add Participant
async function addParticipant({ debate_id, user_id, group }) {
    return prisma.debate_participants.create({
        data: {
            debate_id,
            user_id,
            group
        }
    });
}
// Remove Participant
async function removeParticipant({ debate_id, user_id }) {
    return prisma.debate_participants.deleteMany({
        where: {
            debate_id,
            user_id
        }
    });
}
// Add Response
async function addResponse({ id, debate_id, user_id, text }) {
    return prisma.debate_response.create({
        data: {
            id,
            debate_id,
            user_id,
            text
        }
    });
}
// Update Response
async function updateResponse(response_id, data) {
    return prisma.debate_response.update({
        where: { id: response_id },
        data
    });
}
// Delete Response
async function deleteResponse(response_id) {
    return prisma.debate_response.delete({
        where: { id: response_id }
    });
}
// Give Marks and Feedback to a Response
async function giveMarksAndFeedback(response_id, marks, feedback) {
    return prisma.debate_response.update({
        where: { id: response_id },
        data: { marks,feedback }
    });
}
// Like or Dislike a Response
async function engageResponse({ response_id, user_id, action }) {
    // Try to find an existing engagement
    const existing = await prisma.engagement.findUnique({
        where: {
            res_id_user_id: {
                res_id: response_id,
                user_id
            }
        }
    });
    if (existing) {
        // Update the action (like/dislike)
        return prisma.engagement.update({
            where: { id: existing.id },
            data: { type: action }
        });
    } else {
        // Create a new engagement
        return prisma.engagement.create({
            data: {
                id: uuidv4(),
                res_id: response_id,
                user_id,
                type: action
            }
        });
    }
}
//Get Debate By Id
async function getDebateById(debate_id) {
    return prisma.debates.findUnique({
        where: { id: debate_id },
        include: {
            participants: true,
            debate_response: true
        }
    });
}
//Update debate
async function updateDebate(debate_id, data) {
    return prisma.debates.update({
        where: { id: debate_id },
        data
    });
}
//Delete Debate
async function deleteDebate(debate_id) {
    return prisma.debates.delete({
        where: { id: debate_id }
    });
}
//Submit Debate
async function submitDebate({ debate_id, user_id }) {
    return prisma.debate_participants.updateMany({
        where: { debate_id, user_id },
        data: {
            submitted_at: new Date()
        }
    });
}
//Get user response by id
async function getUserResponseByDebateId(debate_id, user_id) {
  return prisma.debate_response.findFirst({
    where: {
      debate_id,
      user_id
    },
    select: {
      id: true,
      text: true,
      marks: true,
      feedback: true,
      created_at: true,
      updated_at: true
    }
  });
}

async function getAnalyticDebate(debate_id) {
  // Get total number of participants
  const participants = await prisma.debate_participants.count({
    where: { debate_id }
  });

  // Get all response marks
  const responses = await prisma.debate_response.findMany({
    where: {
      debate_id,
      marks: { not: null }
    },
    select: {
      user_id: true,
      marks: true
    }
  });
  if (responses.length === 0) {
    return {
      participants,
      highestMarks: null,
      lowestMarks: null,
      averageMarks: null
    };
  }
  let highest = responses[0];
  let lowest = responses[0];
  let totalMarks = 0;
  for (const res of responses) {
    if (res.marks > highest.marks) highest = res;
    if (res.marks < lowest.marks) lowest = res;
    totalMarks += res.marks;
  }
  const averageMarks = (totalMarks / responses.length).toFixed(2);
  return {
    participants,
    highestMarks: highest,
    lowestMarks: lowest,
    averageMarks
  };
}


module.exports = {
    createDebate,
    getDebateById,
    updateDebate,
    deleteDebate,
    getAnalyticDebate,
    addParticipant,
    submitDebate,
    giveMarksAndFeedback,
    engageResponse,
    addResponse,
    updateResponse,
    deleteResponse,
    removeParticipant,
    getUserResponseByDebateId
};
