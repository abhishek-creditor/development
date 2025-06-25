const debateDao = require('../../dao/debate/debateDao');
const prisma = require('../../config/prismaClient');
const { v4: uuidv4 } = require('uuid');
const { successResponse, errorResponse } = require('../../utils/apiResponse');
const messages = require('../../utils/messages');
const {
  debateSchema,
  addParticipantSchema,
  responseSchema,
  giveMarksSchema,
} = require('../../validator/debateValidate');

// Create Debate
async function createDebate(req, res) {
  try {
    const { error, value } = debateSchema.validate(req.body);
    if (error) return errorResponse(req, res, 400, error.details[0].message);
    const debate = await debateDao.createDebate(value);
    return successResponse(req, res, debate, 201, messages.DEBATE_CREATED_SUCCESSFULLY);
  } catch (err) {
    return errorResponse(req, res, 500, messages.SERVER_ERROR);
  }
}
// Add Participant
async function addParticipant(req, res) {
  try {
    const { error, value } = addParticipantSchema.validate(req.body);
    if (error) return errorResponse(req, res, 400, error.details[0].message);
    const participant = await debateDao.addParticipant(value);
    return successResponse(req, res, participant, 201, messages.PARTICIPANT_CREATED);
  } catch (err) {
    return errorResponse(req, res, 500, messages.SERVER_ERROR);
  }
}
// Remove Participant
async function removeParticipant(req, res) {
  try {
    const { debate_id, user_id } = req.body;
    if (!debate_id || !user_id) {
      return errorResponse(req, res, 400, "debate_id and user_id are required");
    }
    const result = await debateDao.removeParticipant({ debate_id, user_id });
    if (result.count === 0) {
      return errorResponse(req, res, 404, "Participant not found");
    }
    return successResponse(req, res, null, 200, "Participant removed successfully");
  } catch (err) {
    return errorResponse(req, res, 500, messages.SERVER_ERROR);
  }
}
// Submit Debate
async function submitDebate(req, res) {
  try {
    const { debate_id, user_id } = req.body;
    if (!debate_id || !user_id) {
      return errorResponse(req, res, 400, messages.DEBATE_ID_REQUIRED);
    }

    const participant = await prisma.debate_participants.findUnique({
      where: { debate_id_user_id: { debate_id, user_id } }
    });

    if (!participant) {
      return errorResponse(req, res, 404, messages.PARTICIPANT_NOT_FOUND);
    }

    if (participant.submitted_at !== null) {
      return errorResponse(req, res, 400, messages.DEBATE_ALREADY_SUBMITTED);
    }

    const result = await debateDao.submitDebate({ debate_id, user_id });
    return successResponse(req, res, result, 200, messages.DEBATE_SUBMITTED_SUCCESSFULLY);
  } catch (err) {
    return errorResponse(req, res, 500, messages.SERVER_ERROR);
  }
}

// Add Response
async function addResponse(req, res) {
  console.log("addResponse - req.body:", req.body);

  const { error, value } = responseSchema.validate(req.body);
  if (error) {
    console.log("addResponse - validation error:", error.details[0].message);
    return errorResponse(req, res, 400, error.details[0].message);
  }

  const id = uuidv4(); // Generate UUID after validation passes

  try {
    console.log("addResponse - validated value:", value);

    const newResponse = await debateDao.addResponse({ ...value, id });

    console.log("addResponse - newResponse:", newResponse);

    return successResponse(req, res, newResponse, 201, "Response added successfully.");
  } catch (err) {
    console.error("addResponse - error:", err);
    return errorResponse(req, res, 500, "Server error.");
  }
}

// Update Response
async function updateResponse(req, res) {
  try {
    const { response_id } = req.params;
    const { error } = responseSchema.validate(req.body);
    if (error) return errorResponse(req, res, 400, error.details[0].message);

    const result = await debateDao.updateResponse(response_id, req.body);
    return successResponse(req, res, result, 200, messages.RESPONSE_UPDATED_SUCCESSFULLY);
  } catch (err) {
    return errorResponse(req, res, 500, messages.SERVER_ERROR);
  }
}

// Delete Response
async function deleteResponse(req, res) {
  try {
    const { response_id } = req.params;
    await debateDao.deleteResponse(response_id);
    return successResponse(req, res, null, 200, messages.RESPONSE_DELETED_SUCCESSFULLY);
  } catch (err) {
    return errorResponse(req, res, 500, messages.SERVER_ERROR);
  }
}

// Give Marks and feedback to Response
async function submitMarksAndFeedback(req, res) {
  try {
    const { error, value } = giveMarksSchema.validate(req.body);
    if (error) {
      return errorResponse(req, res, 400, error.details[0].message);
    }
    const { response_id, marks, feedback } = value;
    // Get total_marks of the debate linked to the response
    const response = await prisma.debate_response.findUnique({
      where: { id: response_id },
      include: {
        debates: {
          select: { total_marks: true }
        }
      }
    });
    if (!response) {
      return errorResponse(req, res, 404, "Response not found.");
    }
    const maxMarks = response.debates.total_marks;
    if (marks > maxMarks) {
      return errorResponse(req,res,400,`Marks (${marks}) cannot exceed total marks (${maxMarks}).`);
    }
    // Proceed if validation passes
    const result = await debateDao.giveMarksAndFeedback(response_id, marks, feedback);
    return successResponse(req, res, result, 200, "Marks and feedback submitted successfully.");
  } catch (err) {
    console.error("submitMarksAndFeedback - error:", err);
    return errorResponse(req, res, 500, messages.SERVER_ERROR);
  }
}


// Like or Dislike a Response
async function engageResponse(req, res) {
  try {
    console.log("Request body:", req.body);

    const result = await debateDao.engageResponse(req.body);

    console.log("Engagement result:", result);

    res.json({ success: true, data: result });
  } catch (error) {
    console.error("Error in engageResponse:", error);
    res.status(500).json({ success: false, errorMessage: "Server error" });
  }
}

// Get Debate by ID
async function getDebateById(req, res) {
  try {
    const debateId = req.params.debate_id;
    const debate = await debateDao.getDebateById(debateId);
    if (!debate) return errorResponse(req, res, 404, messages.DEBATE_NOT_FOUND);
    return successResponse(req, res, debate, 200, messages.DEBATE_FETCHED_SUCCESSFULLY);
  } catch (err) {
    return errorResponse(req, res, 500, messages.SERVER_ERROR);
  }
}
//get debate by id
async function getMyDebateResponse(req, res) {
  try {
    const { debate_id, user_id } = req.query;
    if (!debate_id || !user_id) {
      return errorResponse(req, res, 400, "debate_id and user_id are required");
    }
    const response = await debateDao.getUserResponseByDebateId(debate_id, user_id);
    if (!response) {
      return errorResponse(req, res, 404, "No response found for this user in the specified debate.");
    }
    return successResponse(req, res, response, 200, "Response fetched successfully");
  } catch (err) {
    console.error("getMyDebateResponse - error:", err);
    return errorResponse(req, res, 500, messages.SERVER_ERROR);
  }
}


// Update Debate
async function updateDebate(req, res) {
  try {
    const debateId = req.params.debate_id;
    const updated = await debateDao.updateDebate(debateId, req.body);
    return successResponse(req, res, updated, 200, messages.DEBATE_UPDATED_SUCCESSFULLY);
  } catch (err) {
    return errorResponse(req, res, 500, messages.SERVER_ERROR);
  }
}

// Delete Debate
async function deleteDebate(req, res) {
  try {
    const debateId = req.params.debate_id;
    await debateDao.deleteDebate(debateId);
    return successResponse(req, res, null, 200, messages.DEBATE_DELETED_SUCCESSFULLY);
  } catch (err) {
    return errorResponse(req, res, 500, messages.SERVER_ERROR);
  }
}

// Get Debate Analytics
async function getDebateAnalytics(req, res) {
  try {
    console.log("Request params:", req.params);

    const debateId = req.params.debate_id;
    if (!debateId) {
      return errorResponse(req, res, 400, messages.DEBATE_ID_REQUIRED);
    }

    const result = await debateDao.getAnalyticDebate(debateId);

    console.log("Analytics result:", result);

    return successResponse(req, res, result, 200, messages.DEBATE_ANALYTICS_FETCHED);
  } catch (error) {
    console.error("Error in getDebateAnalytics:", error);
    return errorResponse(req, res, 500, messages.SERVER_ERROR);
  }
}


module.exports = {
  createDebate,
  addParticipant,
  submitDebate,
  addResponse,
  updateResponse,
  deleteResponse,
  submitMarksAndFeedback,
  engageResponse,
  getDebateById,
  updateDebate,
  deleteDebate,
  getDebateAnalytics,
  removeParticipant,
  getMyDebateResponse
};
