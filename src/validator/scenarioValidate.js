const Joi = require('joi');

const scenarioSchema = Joi.object({
  moduleId: Joi.string().required(),
  title: Joi.string().min(3).required(),
  description: Joi.string().allow('', null).optional(),
  max_attempts: Joi.number().integer().optional(), 
  avatar_url: Joi.string().uri().allow('', null).optional(),
  background_url: Joi.string().uri().allow('', null).optional(),
});


const scenarioUpdateSchema = Joi.object({
  moduleId: Joi.string().optional(),
  title: Joi.string().optional(),
  description: Joi.string().allow('', null).optional(),
  max_attempts: Joi.number().integer().optional(),
  avatar_url: Joi.string().uri().allow('', null).optional(),
  background_url: Joi.string().uri().allow('', null).optional(),
}).min(1)


const scenarioIdParamSchema = Joi.object({
  id: Joi.string().required()
});

const decisionIdParamSchema = Joi.object({
  decisionId: Joi.string().required()
});


const singleDecisionSchema = Joi.object({
  description: Joi.string().min(1).required(),
  decisionOrder: Joi.number().integer().min(1).required(),
  title: Joi.string().allow('', null).optional(),
  score: Joi.number().optional(),
  outcomeType: Joi.string().valid("SUCCESS", "FAILURE", "NEUTRAL").optional(),
  nextAction: Joi.string().valid("CONTINUE", "END").optional(),
});


const createDecisionsBodySchema = Joi.object({
  decisions: Joi.array().items(singleDecisionSchema).min(1).required()
});

const singleChoiceSchema = Joi.object({
  text: Joi.string().min(1).required(),
  outcomeType: Joi.string().valid("SUCCESS", "FAILURE", "NEUTRAL").required(), 
  feedback: Joi.string().allow('').required(),
  nextAction: Joi.string().valid("CONTINUE", "END").required(),
  nextDecisionId: Joi.string().allow('', null).optional(), 
  points: Joi.number().integer().required() , 
});

const createChoicesBodySchema = Joi.object({
  choices: Joi.array().items(singleChoiceSchema).min(1).required()
}).min(1);



const scenarioIdRequiredParamSchema = Joi.object({
  scenarioId: Joi.string().required()
});



module.exports = {
  scenarioSchema,
  scenarioUpdateSchema,
  scenarioIdParamSchema,
  decisionIdParamSchema,
  createDecisionsBodySchema,
  createChoicesBodySchema,
  scenarioIdRequiredParamSchema
};