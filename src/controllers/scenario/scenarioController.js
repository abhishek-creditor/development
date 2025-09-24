const messages = require('../../utils/messages');
const {successResponse, errorResponse} = require('../../utils/apiResponse');
const scenarioDao = require('../../dao/scenario/scenarioDao');


const createScenario = async (req, res) => {
  try {
    const {
      moduleId, 
      title,
      description,
      max_attempts,
      avatar_url,
      background_url
    } = req.body;

    if (!title || !moduleId) { 
      return res.status(400).json({
        message: "Title and Module ID are required."
      });
    }

    const scenario = await scenarioDao.createScenario({
      moduleId, 
      title,
      description,
      max_attempts,
      avatar_url,
      background_url,
    });

    return res.status(201).json({
      message: "Scenario created successfully.",
      data: scenario,
    });
  } catch (error) {
    console.error("Error creating scenario:", error);
    return res.status(500).json({
      message: "Internal Server Error."
    });
  }
};

const updateScenario = async (req, res) => {
  try {
    const { id } = req.params;
    const { 
      moduleId, 
      title, 
      description, 
      max_attempts, 
      avatar_url, 
      background_url 
    } = req.body;

    if (!id) {
      return res.status(400).json({ message: "Scenario ID is required" });
    }

    const updatedScenario = await scenarioDao.updateScenario(id, {
      moduleId, 
      title,
      description,
      max_attempts,
      avatar_url,
      background_url,
    });

    if (!updatedScenario) {
      return res.status(404).json({ message: "Scenario not found" });
    }

    return res.status(200).json({
      message: "Scenario updated successfully",
      data: updatedScenario,
    });
  } catch (error) {
    console.error("Error updating scenario:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};


const deleteScenario = async (req, res) => {
  try {
    const { scenarioId } = req.params;
    if (!scenarioId) {
      return errorResponse(req, res, 400, messages.SCENARIO_ID_REQUIRED);
    }
    const deleted = await scenarioDao.deleteScenario(scenarioId);
    if (!deleted) {
      return errorResponse(req, res, 404, "Scenario not found");
    }
    return successResponse(req, res, deleted, 200, messages.SCENARIO_DELETED);
  } catch (error) {
    console.error("Error deleting scenario:", error);
    return errorResponse(req, res, 500, messages.INTERNAL_SERVER_ERROR);
  }
};


const createDecision = async (req, res) => {
  try {
    const { scenarioId } = req.params;  
    const { decisions } = req.body;

    if (!decisions || !Array.isArray(decisions) || decisions.length === 0) {
      return res.status(400).json({ message: "At least one decision is required" });
    }

    const newDecisions = await scenarioDao.createDecision(scenarioId, decisions);

    return res.status(201).json({
      message: "Decisions created successfully",
      data: newDecisions,
    });
  } catch (error) {
    console.error("Error creating decision(s):", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};


const createChoices = async (req, res) => {
  try {
    const { decisionId } = req.params;
    const { choices } = req.body;

    if (!choices || !Array.isArray(choices) || choices.length === 0) {
      return res.status(400).json({ message: "At least one choice is required" });
    }

    for (const choice of choices) {
      if (choice.nextDecisionId) {
        const nextDecision = await prisma.scenario_decisions.findUnique({
          where: { id: choice.nextDecisionId }
        });
        if (!nextDecision) {
          return res.status(400).json({ message: `Invalid nextDecisionId: ${choice.nextDecisionId}` });
        }
      }
    }

    const newChoices = await scenarioDao.createChoices(decisionId, choices);

    return res.status(201).json({
      message: "Choices created successfully",
      data: newChoices
    });

  } catch (error) {
    console.error("Error creating choices:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};



const getScenariosByModule = async (req, res) => {
  try {
    const { module_id } = req.params;

    if (!module_id) {
      return res.status(400).json({ message: "Module ID is required." });
    }

    const scenarios = await scenarioDao.getScenariosByModule(module_id);

    if (scenarios.length === 0) {
      return res.status(404).json({ message: "No scenarios found for this module." });
    }

    return res.status(200).json({
      message: "Scenarios fetched successfully.",
      data: scenarios,
    });
  } catch (error) {
    console.error("Error fetching scenarios by module:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};



const getScenario = async (req, res) => {
  try {
    const { scenarioId } = req.params;

    if (!scenarioId) {
      return errorResponse(req, res, 400, "Scenario ID is required.");
    }

    const scenario = await scenarioDao.getScenario(scenarioId);

    if (!scenario) {
      return errorResponse(req, res, 404, "Scenario not found.");
    }

    return res.status(200).json({
      message: "Scenario fetched successfully.",
      data: scenario,
    });
  } catch (error) {
    console.error("Error fetching scenario:", error);
    return errorResponse(req, res, 500, "Internal Server Error.");
  }
};







const startScenarioAttempt = async (req, res) => {
  try {
    const userId = req.user.id;
    const { scenarioId } = req.params;

    const data = await scenarioDao.startOrResumeScenarioAttempt(userId, scenarioId);

    if (!data) {
      return errorResponse(
        req,
        res,
        403,
        messages.MAX_ATTEMPTS_REACHED_OR_SCENARIO_NOT_FOUND
      );
    }

    return successResponse(req, res, data, 200, messages.SCENARIO_ATTEMPT_STARTED);
  } catch (error) {
    console.error("Error starting/resuming scenario:", error);
    return errorResponse(req, res, 500, messages.INTERNAL_SERVER_ERROR);
  }
};



const submitScenarioResponse = async (req, res) => {
  try {
    const { attemptId, choiceId } = req.body;

    if (!attemptId || !choiceId) {
      return errorResponse(req, res, 400, messages.MISSING_REQUIRED_FIELDS);
    }
    const result = await scenarioDao.submitResponseAndCalculateScore(attemptId, choiceId);

    if (!result) {
      return errorResponse(req, res, 404, messages.ATTEMPT_OR_CHOICE_NOT_FOUND);
    }
    return successResponse(req, res, result, 200, messages.RESPONSE_SUBMITTED_AND_SCORE_UPDATED);
  } catch (error) {
    console.error('Error submitting scenario response:', error);
    return errorResponse(req, res, 500, messages.INTERNAL_SERVER_ERROR);
  }
};



const getScenarioUserAttempts = async (req, res) => {
  try {
    const { scenarioId } = req.params;
    if (!scenarioId) {
      return errorResponse(req, res, 400, 'scenarioId is required');
    }

    const attempts = await scenarioDao.getScenarioAttemptsByScenarioId(scenarioId);
    
    // Group attempts by user
    const grouped = {};
    attempts.forEach((a) => {
      const userId = a.user_id;
      if (!grouped[userId]) {
        grouped[userId] = {
          userId,
          name: `${(a.user.first_name || a.user.firstName || '').trim()} ${(a.user.last_name || a.user.lastName || '').trim()}`.trim(),
          email: a.user.email || null,
          totalAttempts: 0,
          attempts: []
        };
      }

      grouped[userId].totalAttempts += 1;
      grouped[userId].attempts.push({
        attemptId: a.id,
        attemptNo: a.attempt_no,
        score: a.score,
        status: a.status,
        completedAt: a.completed_at
      });
    });

    return successResponse(req, res, Object.values(grouped), 200, messages.SCENARIO_ATTEMPTS_FETCHED || 'Scenario attempts fetched');
  } catch (error) {
    console.error('Error fetching scenario user attempts:', error);
    return errorResponse(req, res, 500, messages.INTERNAL_SERVER_ERROR);
  }
};

const getScenarioScore = async (req, res) => {
  try {
    const { scenarioId } = req.params;  
    const userId = req.user.id;          

    const result = await scenarioDao.getScenarioScore(userId, scenarioId);

    if (!result) {
      return errorResponse(req, res, 404, messages.ATTEMPT_NOT_FOUND);
    }

    return successResponse(req, res, result, 200, messages.SCORES_FETCHED_SUCCESSFULLY);
  } catch (error) {
    console.error("Error fetching scenario score:", error);
    return errorResponse(req, res, 500, messages.INTERNAL_SERVER_ERROR);
  }
};



const getRemainingScenarioAttempts = async (req, res) => {
  try {
    const userId = req.user.id;          
    const { scenarioId } = req.params;  
    const scenario = await scenarioDao.getScenarioMaxAttempts(scenarioId);
    if (!scenario) {
      return errorResponse(req, res, 404, messages.SCENARIO_NOT_FOUND);
    }
    const attempted = await scenarioDao.getUserScenarioAttemptCount(userId, scenarioId);

    const maxAttempts = scenario.max_attempts || 1;
    const remaining = Math.max(0, maxAttempts - attempted);

    return successResponse(
      req,
      res,
      { scenarioId, maxAttempts, attempted, remainingAttempts: remaining },
      200,
      messages.REMAINING_ATTEMPTS_FETCHED
    );
  } catch (error) {
    console.error("Error fetching remaining scenario attempts:", error);
    return errorResponse(req, res, 500, messages.INTERNAL_SERVER_ERROR);
  }
};


module.exports = { 
  createScenario, 
  createDecision, 
  createChoices, 
  getScenariosByModule, 
  updateScenario, 
  getScenario,
  deleteScenario,
  startScenarioAttempt,
  submitScenarioResponse,
  getScenarioUserAttempts,
  getScenarioScore,
  getRemainingScenarioAttempts
};
