const express = require('express');
const router = express.Router();
const courseController = require('../../controllers/admin/courseController');
const { verifyToken ,accessTo} = require('../../middleware/authMiddleware');

router.use(verifyToken);

//couses Routes
router.post('/createCourse', courseController.createCourse);
router.get('/getAllCourses', courseController.getAllCourses);
router.get('/getCourseById', courseController.getCourseById);

//Modules Routes
router.post('/modules', courseController.createModule);



module.exports = router;
