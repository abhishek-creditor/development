const express = require('express')
const router = express.Router()
const { verifyToken } = require('../../middleware/authMiddleware');
const { getMyCourses, getMyCourseById } = require('../../controllers/user/userCourseController');
 
// Apply auth middleware to all routes
router.use(verifyToken);

// Course Routes
router.get('/getMyCourses', getMyCourses);
router.get('/getMyCourseById', getMyCourseById)

module.exports = router;
