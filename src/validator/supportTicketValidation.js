const Joi = require('joi');
exports.createTicketValidation = Joi.object({
  title: Joi.string().max(255).required(),
  description: Joi.string().required(),
  student_id: Joi.string().uuid().required(),
  status: Joi.string().valid('open', 'closed', 'pending').default('open'),
});
exports.addReplyValidation = Joi.object({
  ticket_id: Joi.string().uuid().required(),
  message: Joi.string().required(),
  sender_id: Joi.string().uuid().required(),
  sender_role: Joi.string().valid('student', 'admin', 'support').required(),
});
