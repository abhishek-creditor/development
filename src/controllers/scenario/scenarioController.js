const scenarioDao = require('../../dao/scenario/scenarioDao');

const createScenario = async (req, res) => {
  try {
    const { title, description, max_attempts, avatar_url, background_url } = req.body;

    if (!title) {
      return res.status(400).json({ message: "Title is required" });
    }

    const scenario = await scenarioDao.createScenario({
      title,
      description,
      max_attempts,
      avatar_url,
      background_url,
    });

    return res.status(201).json({
      message: "Scenario created successfully",
      data: scenario,
    });
  } catch (error) {
    console.error("Error creating scenario:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};


const createDecision = async (req, res) => {
  try {
    const { scenarioId } = req.params;
    const { decisions } = req.body;

    if (!decisions || !Array.isArray(decisions) || decisions.length === 0) {
      return res.status(400).json({ message: "At least one decision is required" });
    }

    const newDecisions = await scenarioDao.createDecisions(parseInt(scenarioId), decisions);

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

    // Validate nextDecisionId for each choice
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

    const newChoices = await scenarioDao.createChoices(parseInt(decisionId), choices);

    return res.status(201).json({
      message: "Choices created successfully",
      data: newChoices
    });

  } catch (error) {
    console.error("Error creating choices:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};
module.exports = { createScenario, createDecision, createChoices };
