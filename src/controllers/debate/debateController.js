const debateDao = require('../../dao/debate/debateDao');
const { successResponse,errorResponse} = require('../../utils/apiResponse');
const messages = require('../../utils/messages');
const { debateSchema } = require('../../validator/debateValidate');

// Create
async function createDebate(req, res) {
  try {
    const { error, value } = debateSchema.validate(req.body);
    if (error) {
      return errorResponse(req, res, 400, error.details[0].message);
    }
    const debate = await debateDao.createDebate(value);

    return successResponse(req,res,debate,201,messages.DEBATE_CREATED_SUCCESSFULLY);
    
  } catch (err) {
    return errorResponse(req, res, 500,messages.SERVER_ERROR);
  }
}
// Get Debate
async function getDebateById(req, res) {
  try {
    const debateId = req.params.debate_id;
    const debate = await debateDao.getDebateById(debateId);
    if (!debate) {
      return errorResponse(req, res, 404, messages.DEBATE_NOT_FOUND);
    }
    return successResponse(req, res, debate, 200, messages.DEBATE_FETCHED_SUCCESSFULLY);
  } catch (err) {
    return errorResponse(req, res, 500,messages.SERVER_ERROR);
  }
}

//Update Debate
async function updateDebate(req, res) {
  try {
    const debateId = req.params.debate_id;
    if (!debateId) {
      return errorResponse(req, res, 400, 'Debate ID is required');
    }
    const updatedDebate = await debateDao.updateDebate(debateId, req.body);
    return successResponse(req, res, updatedDebate, 200, messages.DEBATE_UPDATED_SUCCESSFULLY);
  } catch (err) {
    return errorResponse(req, res, 500, messages.SERVER_ERROR);
  }
}

//Delete Debate
async function deleteDebate(req, res) {
  try {
    const debateId = req.params.debate_id;
     if (!debateId) {
      return errorResponse(req, res, 400, 'Debate ID is required');
    }
    await debateDao.deleteDebate(debateId);
    return successResponse(req, res, null, 200, messages.DEBATE_DELETED_SUCCESSFULLY);
  } catch (err) {
    return errorResponse(req, res, 500, messages.SERVER_ERROR);
  }
}

// Add statement
async function addStatement(req, res) {
  try {
    const debateId = req.params.debate_id;
    if (!debateId) {
      return errorResponse(req, res, 400, 'Debate ID is required');
    }
    const { content } = req.body;
    if (!content || typeof content !== 'string' || content.trim() === '') {
      return errorResponse(req, res, 400, 'Valid statement content is required');
    }
    const statement = await debateDao.addStatementData(debateId, req.body);
    return successResponse(req, res, statement, 201, messages.STATEMENT_ADDED_SUCCESSFULLY);
  } catch (err) {
    return errorResponse(req, res, 500,messages.SERVER_ERROR);
  }
}

//Update Statement
async function updateStatement(req, res) {
  try {
    const statementId = req.params.statement_id;
     if (!statementId) {
      return errorResponse(req, res, 400, 'Statement id is required');
    }
     const existingStatement = await debateDao.getStatementById?.(statementId);
    if (existingStatement === null || existingStatement === undefined) {
      return errorResponse(req, res, 404, messages.STATEMENT_NOT_FOUND || 'Statement not found');
    }
    const updatedStatement = await debateDao.updateStatement(statementId, req.body);
    return successResponse(req, res, updatedStatement, 200, messages.STATEMENT_UPDATED_SUCCESSFULLY);
  } catch (err) {
    return errorResponse(req, res, 500,messages.SERVER_ERROR);
  }
}
// Delete Statement
async function deleteStatement(req, res) {
  try {
    const statementId = req.params.statement_id;
    if(!statementId){
        return errorResponse(req, res, 400, 'Statement id is required');
    }
    const deletedStatement = await debateDao.deleteStatement(statementId);
    return successResponse(req, res, deletedStatement, 200, messages.STATEMENT_DELETED_SUCCESSFULLY);
  } catch (err) {
    return errorResponse(req, res, 500,messages.SERVER_ERROR);
  }
}

async function getDebateAnalytics(req, res) {
  try {
    const debateId = req.params.debate_id;
    if (!debateId) {
      return errorResponse(req, res, 400, 'Debate ID is required');
    }
    const analytics = await debateDao.getAnalyticDebate(debateId);
    return successResponse(req, res, analytics, 200, messages.DEBATE_ANALYTICS_FETCHED);
  } catch (err) {
    return errorResponse(req, res, 500,messages.SERVER_ERROR);
  }
}

module.exports = {
    createDebate,
    getDebateById,
    updateDebate,
    deleteDebate,
    addStatement,
    updateStatement,
    deleteStatement,
    getDebateAnalytics
}
