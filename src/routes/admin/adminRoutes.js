const express = require('express');
const router = express.Router();
const courseController = require('../../controllers/admin/courseController');
const { verifyToken} = require('../../middleware/authMiddleware');
const { uploadMiddleware } = require('../../middleware/uploadMiddleware');

router.use(verifyToken);

//couses Routes
router.post('/createCourse', uploadMiddleware, (err, req, res, next) => handleError(err, req, res, next), courseController.createCourse);
router.get('/getAllCourses', courseController.getAllCourses);
router.get('/getCourseById', courseController.getCourseById);

router.post('/addLearnerToCourse', courseController.addLearnerToCourse);

//Modules Routes
router.post('/modules', courseController.createModule);



module.exports = router;
