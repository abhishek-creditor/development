const express = require('express')
const router = express.Router()
const { verifyToken } = require('../../middleware/authMiddleware');
const { getMyCourses, getMyCourseById } = require('../../controllers/userCourse/userCourseController');
 
// Apply auth middleware to all routes
router.use(verifyToken);

// Course Routes
router.get('/my-courses', getMyCourses);
router.get('/my-coursesid', getMyCourseById)

module.exports = router;
