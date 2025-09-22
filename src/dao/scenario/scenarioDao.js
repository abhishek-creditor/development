// src/dao/scenarioDao.js
const prisma = require('../../config/prismaClient');


const createScenario = async (scenarioData) => {
  try {
    const newScenario = await prisma.scenarios.create({
      data: {
        module_id: scenarioData.moduleId, 
        title: scenarioData.title,
        description: scenarioData.description ?? null,
        max_attempts: scenarioData.max_attempts ?? 1,
        avatar_url: scenarioData.avatar_url ?? null,
        background_url: scenarioData.background_url ?? null,
      },
    });
    return newScenario;
  } catch (error) {
    console.error('Error creating scenario:', error);
    throw error;
  }
};

const updateScenario = async (scenarioId, scenarioData) => {
  try {
    const updatedScenario = await prisma.scenarios.update({
      where: {
        id: scenarioId,
      },
      data: {
        module_id: scenarioData.moduleId, 
        title: scenarioData.title,
        description: scenarioData.description,
        max_attempts: scenarioData.max_attempts,
        avatar_url: scenarioData.avatar_url,
        background_url: scenarioData.background_url,
      },
    });
    return updatedScenario;
  } catch (error) {
    console.error("Error updating scenario:", error);
    throw error;
  }
};

const deleteScenario = async (scenarioId) => {
  try {
    const deletedScenario = await prisma.scenarios.delete({
      where: { id: scenarioId },
    });
    return deletedScenario;
  } catch (error) {
    if (error.code === "P2025") {
      // Record not found
      return null;
    }
    throw error;
  }
};


const createDecision = async (scenarioId, decisionsData) => {
  if (!scenarioId || typeof scenarioId !== "string") {
    throw new Error("Invalid scenarioId (must be UUID string)");
  }

  try {
    const newDecisions = await prisma.$transaction(
      decisionsData.map((decision) =>
        prisma.scenario_decisions.create({
          data: {
            scenario_id: scenarioId,
            description: decision.description ?? null,
            decisionOrder: decision.decisionOrder ?? null,
          },
        })
      )
    );
    return newDecisions;
  } catch (error) {
    console.error("Error creating decisions:", error);
    throw error;
  }
};


const createChoices = async (decisionId, choicesData) => {
  try {
    const newChoices = await prisma.scenario_choices.createMany({
      data: choicesData.map(choice => ({
        decision_id: decisionId,
        text: choice.text,
        branch_type: choice.outcomeType.toUpperCase(),  
        feedback: choice.feedback ?? null,
        next_action: choice.nextAction?.toUpperCase() || "CONTINUE", 
        next_decision_id: choice.nextDecisionId ?? null,
        points: choice.points ?? 0
      })),
      skipDuplicates: true
    });

    return newChoices;
  } catch (error) {
    console.error("Error creating choices:", error);
    throw error;
  }
};



const getScenariosByModule = async (moduleId) => {
  try {
    const scenarios = await prisma.scenarios.findMany({
      where: {
        module_id: moduleId, 
      },
      orderBy: { created_at: "desc" },
    });

    return scenarios;
  } catch (error) {
    console.error("Error in getScenariosByModule DAO:", error);
    throw error;
  }
};



const getScenario = async (scenarioId) => {
  try {
    const scenario = await prisma.scenarios.findUnique({
      where: {
        id: scenarioId,
      },
      include: {
        decisions: {
          include: {
            choices: true, 
          },
        },
      },
    });
    return scenario;
  } catch (error) {
    console.error("Error in getScenarioById DAO:", error);
    throw error;
  }
};
module.exports = { 
  createScenario, 
  createDecision,
  deleteScenario, 
  createChoices, 
  getScenariosByModule, 
  updateScenario, 
  getScenario 
};