const Joi = require('joi');


const debateSchema = Joi.object({
  module_id: Joi.string().uuid().required(),
  title: Joi.string().min(3).max(255).required(),
  statement: Joi.string().min(10).required(),
  debate_type: Joi.string().valid('FOR_AGAINST', 'OPEN_ENDED').optional(),
  status: Joi.string().valid('DRAFT', 'PUBLISHED').optional(), 
  start_date: Joi.date().iso().optional(),
  end_date: Joi.date().iso().optional(),
});

module.exports = {
    debateSchema
}
