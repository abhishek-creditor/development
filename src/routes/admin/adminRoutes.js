const express = require('express');
const router = express.Router();
const courseController = require('../../controllers/admin/courseController');
const {createAssignment} = require('../../controllers/admin/courseController')


//couses Routes
router.post('/createCourse', courseController.createCourse);
router.get('/getAllCourses', courseController.getAllCourses);
router.get('/getCourseById', courseController.getCourseById);
router.post('/course/modules/:id/assessment/assignment/', createAssignment);

//Modules Routes
router.post('/modules', courseController.createModule);


module.exports = router;
