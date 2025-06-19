const express = require('express');
const router = express.Router();
const {submitAssignment} = require('../../controllers/user/userAssignmentController')

//learner assignment routes
router.post('/course/modules/:id/assessment/assignment/:id/submit', submitAssignment);




module.exports = router;