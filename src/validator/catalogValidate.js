const Joi = require("joi");

const catalogSchema = Joi.object({
  name: Joi.string().trim().required(),
  description: Joi.string().allow('').optional(),
  thumbnail: Joi.string().uri().optional(),
  courseIds: Joi.array().items(Joi.string()).optional(),
  order : Joi.number().integer().optional(),
  category : Joi.string().valid('STARTER', 'PREMIUM').default('STARTER'),
});


const addCoursesToCatalogSchema = Joi.object({
  courseIds: Joi.array().items(Joi.string().trim().required()).min(1).required()
});


const updateCatalogSchema = Joi.object({
  name: Joi.string().trim().optional(),
  description: Joi.string().allow('').optional(),
  thumbnail: Joi.string().uri().optional(),
  courseIds: Joi.array().items(Joi.string()).optional(),
  order : Joi.number().integer().min(1).optional(),
  category : Joi.string().valid('STARTER', 'PREMIUM').default('STARTER'),
});

module.exports = { catalogSchema,addCoursesToCatalogSchema,updateCatalogSchema };
