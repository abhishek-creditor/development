const Joi = require('joi');

const createOrganizationSchema = Joi.object({
  name: Joi.string().min(3).max(100).required(),
  description: Joi.string().max(500).allow(null, ''),
  annual_price: Joi.number().precision(2).required(),
  monthly_price: Joi.number().precision(2).required(),
  credit: Joi.number().integer().min(0).required(),
  logo_url: Joi.string().uri().allow(null, ''),
  status: Joi.string().valid('ACTIVE', 'SUSPENDED','DELETED').required(),
  storage_limit: Joi.number().integer().min(0).required(),
  user_limit: Joi.number().integer().min(1).required(),
});

module.exports = {
  createOrganizationSchema,
};