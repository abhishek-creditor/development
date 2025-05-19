const courseDAO = require('../../dao/admin/courseDao');
const { successResponse, errorResponse } = require('../../utils/apiResponse');
const messages = require('../../utils/messages');

module.exports.createCourse = async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      estimated_duration,
      instructor_id,
      courseType,
      price,
      requireFinalQuiz,
      thumbnail,
      isHidden,
      course_status,
      lockModules,
    } = req.body;

    if (!title || !description) {
      return errorResponse(req, res, 400, messages.TITLE_DESCRIPTION_REQUIRED);
    }

    const course = await courseDAO.createCourse({
      title,
      description,
      category,
      estimated_duration,
      instructor_id,
      courseType,
      price,
      requireFinalQuiz,
      thumbnail,
      isHidden,
      course_status,
      lockModules,
    });

    return successResponse(req, res, course, 201, messages.COURSE_CREATED_SUCCESSFULLY);
  } catch (error) {
    console.error('Error creating course:', error);
    return errorResponse(req, res, 500, messages.SERVER_ERROR);
  }
};

module.exports.getAllCourses = async (req, res) => {
  try {
    const courses = await courseDAO.getCourses();
    return successResponse(req, res, courses, 200, messages.COURSES_FETCHED_SUCCESSFULLY);
  } catch (error) {
    console.error('Error fetching courses:', error);
    return errorResponse(req, res, 500, messages.SERVER_ERROR);
  }
};

module.exports.getCourseById = async (req, res) => {
  try {
    const { id } = req.query;
    const course = await courseDAO.getCourseById(id);

    if (!course || course.deleted_at) {
      return errorResponse(req, res, 404, messages.COURSE_NOT_FOUND);
    }

    return successResponse(req, res, course, 200, messages.COURSE_FETCHED_SUCCESSFULLY);
  } catch (error) {
    console.error('Error fetching course:', error);
    return errorResponse(req, res, 500, messages.SERVER_ERROR);
  }
};

module.exports.createModule = async (req, res) => {
    try {
      const {
        course_id,
        title,
        description,
        order,
        estimated_duration,
        module_status = 'DRAFT',
        thumbnail,
      } = req.body;
  
      // Basic manual validation (you can also use Joi or Zod)
      if (!course_id || !title || typeof order !== 'number') {
        return res.status(400).json({ message: 'Missing required fields' });
      }
  
      const newModule = await createModule({
        course_id,
        title,
        description,
        order,
        estimated_duration,
        module_status,
        thumbnail,
      });
  
      return res.status(201).json(newModule);
    } catch (error) {
      console.error('Error creating module:', error);
      return res.status(500).json({ message: 'Internal server error' });
    }
  };
  