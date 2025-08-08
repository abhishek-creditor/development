const express = require('express');
const router = express.Router();
const courseController = require('../../controllers/admin/courseController');
const { verifyToken} = require('../../middleware/authMiddleware');
const { uploadMiddleware, handleError } = require('../../middleware/uploadMiddleware');

router.use(verifyToken);

//couses Routes
router.post('/createCourse', uploadMiddleware, (err, req, res, next) => handleError(err, req, res, next), courseController.createCourseController);
router.put('/editCourse/:courseId', uploadMiddleware, (err, req, res, next) => handleError(err, req, res, next), courseController.editCourseController);
router.post('/addInstructor/:courseId', courseController.addInstructorController);
router.post('/addAdmin/:courseId', courseController.addAdminController);
router.get('/getAllCourses', courseController.getAllCoursesController);
router.get('/getCourseById/:id', courseController.getCourseByIdController);
router.post('/addLearnerToCourse', courseController.addLearnerToCourse);
router.get('/:courseId/getAllUsersByCourseId', courseController.getAllUsersByCourse);
router.delete('/:courseId/delete', courseController.deleteCourse);
router.post('/:courseId/unenrollUser', courseController.unenrollUser);


//User's/Learner's Routes 

router.get('/getCourses', courseController.getUserCoursesController)
router.post('/getUserCoursesByUserId', courseController.getUserCoursesByUserId );

//Modules Routes
router.post('/modules', courseController.createModule);



module.exports = router;
