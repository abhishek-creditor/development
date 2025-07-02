const Joi = require('joi');

const essaySchema = Joi.object({
  title : Joi.string().max(150),
  description : Joi.string().max(400),
  max_points : Joi.number().integer().required(),
  time_limit : Joi.number().integer().required(),
  word_limit  : Joi.number().integer().required(),
  difficulty  : Joi.string().valid('EASY', 'MEDIUM', 'HARD').required(),
  essay_topic : Joi.string().max(400),
  passing_score : Joi.number().integer().required(),
  instructions : Joi.string(),
  end_date : Joi.date().iso().optional(),
  created_by : Joi.string().required(),
  updated_by : Joi.string().required(),
  module_id : Joi.string().required(),
})


const updateEssaySchema = Joi.object({
  title : Joi.string().max(150),
  description : Joi.string().max(400),
  max_points : Joi.number().integer().required(),
  time_limit : Joi.number().integer().required(),
  word_limit  : Joi.number().integer().required(),
  difficulty  : Joi.string().valid('EASY', 'MEDIUM', 'HARD').required(),
  essay_topic : Joi.string().max(400),

  instructions : Joi.string(),
  end_date : Joi.date().iso().optional(),
  created_by : Joi.string().required(),
  updated_by : Joi.string().required(),
  module_id : Joi.string().required(),
})


const essay_submissionSchema = Joi.object({
  text : Joi.string().required(),
  essay_id : Joi.string().required(),
  student_id : Joi.string().required(),
  time_spent : Joi.number.integer().required(),
  word_count : Joi.number.integer().required(),
  grading_status : Joi.string().valid('GRADED', 'PENDING').optional(),
  score : Joi.number.integer().optional(),
  feedback : Joi.string().optional(),
})


module.exports = {essaySchema, updateEssaySchema, essay_submissionSchema};