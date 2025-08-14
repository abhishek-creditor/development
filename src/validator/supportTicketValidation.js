const Joi = require('joi');

const createTicketSchema = Joi.object({
  subject: Joi.string().required(),
  description: Joi.string().required(),
  category: Joi.string().required(),
  priority: Joi.string().valid("LOW", "MEDIUM", "HIGH").optional()
});

const addReplySchema = Joi.object({
  message: Joi.string().required(),
});

module.exports = {
  createTicketSchema,
  addReplySchema,
};
