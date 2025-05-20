const userCourseDao = require("../../dao/Course/userCourse")
const { successResponse, errorResponse } = require('../../utils/apiResponse');

const getMyCourses = async (req, res) => {
    try {
        const userId = req.user.id;
        
        
        if (!userId) {
            return errorResponse(req, res, 400, "User ID is required");
        }
        const courses = await userCourseDao.getMyCourses(userId);
        return successResponse(req, res, courses, 200, "Enrolled courses retrieved successfully");
    } catch (error) {
        return errorResponse(req, res, 500, `Error fetching enrolled courses: ${error.message}`);
    }
};

const getMyCourseById = async (req, res) => {
    try {
        const userId = req.user.id;
        const { courseId } = req.params;
        if (!userId || !courseId) {
            return errorResponse(req, res, 400, "User ID and Course ID are required");
        }
        const course = await userCourseDao.getMyCourseById(userId, courseId);
        if (!course) {
            return errorResponse(req, res, 404, "Course not found or not enrolled");
        }
        return successResponse(req, res, course, 200, "Course retrieved successfully");
    } catch (error) {
        return errorResponse(req, res, 500, `Error fetching course: ${error.message}`);
    }
};

module.exports = {
    getMyCourses,
    getMyCourseById
};