const Joi = require('joi');

const createCourseSchema = Joi.object({
  title: Joi.string().max(150).required(),
  description: Joi.string().required(),
  category: Joi.string().max(50).optional(),
  estimated_duration: Joi.number().optional(),
  instructor_id: Joi.string().optional(),
  courseType: Joi.string().valid('SEQUENTIAL', 'OPEN').optional(),
  price: Joi.number().min(0).optional(),
  requireFinalQuiz: Joi.boolean().optional(),
  thumbnail: Joi.string().uri().optional(),
  isHidden: Joi.boolean().optional(),
  course_status: Joi.string().valid('DRAFT', 'PUBLISHED').optional(),
  lockModules: Joi.string().valid('LOCKED', 'UNLOCKED').optional(),
  grantAccessToUserId: Joi.string().optional(),
});

module.exports = {
  createCourseSchema,
};
