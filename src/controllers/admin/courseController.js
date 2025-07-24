const courseDAO = require('../../dao/admin/courseDao');
const { successResponse, errorResponse } = require('../../utils/apiResponse');
const messages = require('../../utils/messages');
const { createCourseSchema } = require('../../validator/courseValidate');
const prisma = require('../../config/prismaClient')


module.exports.createCourse = async (req, res) => {
  try {
    const { error, value } = createCourseSchema.validate(req.body);
    if (error) {
      return errorResponse(req, res, 400, error.details[0].message);
    }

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
      grantAccessToUserId,
    } = value;

    const accessUserId = grantAccessToUserId || instructor_id;

    const [course, access] = await prisma.$transaction([
      prisma.courses.create({
        data: {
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
        },
      }),
      ...(accessUserId
        ? [prisma.user_course_access.create({
            data: {
              user_id: accessUserId,
              course_id: undefined, // will be set in post-step
              granted_by: 'MANUAL',
            },
          })]
        : []),
    ]);

    if (accessUserId) {
      await prisma.user_course_access.updateMany({
        where: { course_id: null },
        data: { course_id: course.id },
      });
    }

    return successResponse(req, res, course, 201, messages.COURSE_CREATED_SUCCESSFULLY);

  } catch (error) {
    console.error('Error creating course:', error);

    const message =
      process.env.NODE_ENV === 'development'
        ? error.message
        : messages.SERVER_ERROR;

    return errorResponse(req, res, 500, message);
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


  