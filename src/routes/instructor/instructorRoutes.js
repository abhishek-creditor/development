const express = require('express');
const router = express.Router();
const {verifyToken, accessTo} = require('../../middleware/authMiddleware');
const {getUserAllData, getUserProgressData, getCourseAnalytics} = require('../../controllers/instructor/instructorController')

router.use(verifyToken);

router.post('/getUserAllData',accessTo('admin', 'instructor') , getUserAllData); 
router.post('/getUserProgressData', accessTo('admin', 'instructor'), getUserProgressData);

router.get('/getCourseAnalytics', accessTo('admin', 'instructor'), getCourseAnalytics);

module.exports = router;
