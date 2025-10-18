const express = require('express');
const router = express.Router();
const {verifyToken, accessTo} = require('../../middleware/authMiddleware');
const {getUserAllData, getUserProgressData, getCourseAnalytics, getCourseAndEnrollments, getEventAttendance} = require('../../controllers/instructor/instructorController')

router.use(verifyToken);

router.post('/getUserAllData',accessTo('admin', 'instructor') , getUserAllData); 
router.post('/getUserProgressData', accessTo('admin', 'instructor'), getUserProgressData);

router.get('/getCourseAnalytics', accessTo('admin', 'instructor'), getCourseAnalytics);
router.get('/getCourseAndEnrollments', accessTo('admin', 'instructor'), getCourseAndEnrollments );
router.get('/events/:eventid/attendance', accessTo('admin', 'instructor'),  getEventAttendance);

module.exports = router;
