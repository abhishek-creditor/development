const Joi = require('joi');

const quizSchema = Joi.object({
  module_id: Joi.string().required(),
  title: Joi.string().min(3).required(),
  type: Joi.string().valid('FINAL','GENERAL').required(),
  maxAttempts: Joi.number().integer().optional(),
  time_estimate: Joi.number().integer().optional(),
  max_score: Joi.number().optional(),
  min_score: Joi.number().optional().custom((value, helpers) => {
      const { max_score } = helpers.state.ancestors[0];
      if (max_score !== undefined && value > max_score) {
        return helpers.message('Min score cannot be greater than max score');
      }
      return value;
    }, 'Min-Max Check'),
});


const quizUpdateSchema = Joi.object({
  title: Joi.string().min(3).optional(),
  type: Joi.string().valid('FINAL','GENERAL').optional(),
  maxAttempts: Joi.number().integer().optional(),
  time_estimate: Joi.number().integer().optional(),
  max_score: Joi.number().optional(),
  min_score: Joi.number().optional().custom((value, helpers) => {
    const { max_score } = helpers.state.ancestors[0];
    if (max_score !== undefined && value > max_score) {
      return helpers.message('Min score cannot be greater than max score');
    }
    return value;
  }, 'Min-Max Check'),
}).min(1); 


const validTypes = ['MCQ', 'TRUE_FALSE', 'FILL_UPS', 'SCQ','ONE_WORD', 'SEQUENCE','CATEGORIZATION'];
const questionOptionSchema = Joi.object({
  text: Joi.string().trim().required(),
  isCorrect: Joi.boolean().allow(null).optional(),
  matchWith: Joi.string().allow(null, '').optional(),
  orderIndex: Joi.number().integer().min(0).optional(),
  category: Joi.string().allow(null, '').optional(), 
  isCategory: Joi.boolean().optional(), 
});

const bulkUploadQuestionSchema = Joi.object({
  texts: Joi.array().items(Joi.string().trim().required()).min(1).required(),
  correctAnswers: Joi.array().items(Joi.string().allow('').optional()).required(),
  question_types: Joi.array().items(Joi.string().valid(...validTypes)).required(),
   question_options: Joi.array()
    .items(Joi.array().items(questionOptionSchema))
    .optional()
}).custom((value, helpers) => {
  const { texts, correctAnswers, question_types, question_options } = value;
  const len = texts.length;
  if (
    correctAnswers.length !== len ||
    question_types.length !== len
  ) {
    return helpers.error("any.invalid");
  }
  return value;
}, "Array length validation")
.messages({
  "any.invalid": "All arrays (texts, correctAnswers, question_types, question_options if provided) must be of equal length."
});


const updateQuestionSchema = Joi.object({
  text: Joi.string().trim().required(),
  correct_answer: Joi.string().allow('').optional(),
  question_type: Joi.string().valid(...validTypes).required(),
  question_options: Joi.array().items(questionOptionSchema).optional(),
});

const questionIdParamSchema = Joi.object({
  questionId: Joi.string().required() 
});



module.exports = {
  quizSchema,
  quizUpdateSchema,
  bulkUploadQuestionSchema,
  updateQuestionSchema,
  questionIdParamSchema,
};
