const { body } = require('express-validator');

exports.resourceValidation = [
  body('group_id').notEmpty().withMessage('Group ID is required'),
  body('resource_type').isIn(['PDF', 'DOCX', 'VIDEO', 'AUDIO', 'IMAGE', 'LINK', 'OTHER']).withMessage('Invalid resource type'),
];
