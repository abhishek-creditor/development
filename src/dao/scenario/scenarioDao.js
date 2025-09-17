// src/dao/scenarioDao.js
const prisma = require('../../config/prismaClient');


const createScenario = async (scenarioData) => {
  try {
    const newScenario = await prisma.scenarios.create({
      data: {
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
    // throw error;
  }
};


const createDecision = async (scenarioId, decisionsData) => {
  try {
    const newDecisions = await prisma.$transaction(
      decisionsData.map(decision =>
        prisma.scenario_decisions.create({
          data: {
            scenario_id: scenarioId,
            title: decision.title ?? null,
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
        outcome_type: choice.outcomeType,
        feedback: choice.feedback ?? null,
        next_decision_id: choice.nextDecisionId ?? null,
        points: choice.points ?? 0
      })),
      skipDuplicates: true  // optional, avoid duplicate entries
    });

    return newChoices;
  } catch (error) {
    console.error("Error creating choices:", error);
    throw error;
  }
};

module.exports = { createScenario, createDecision, createChoices };