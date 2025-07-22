const courseDAO = require('../../dao/admin/courseDao');
const { successResponse, errorResponse } = require('../../utils/apiResponse');
const messages = require('../../utils/messages');
const { createCourseSchema } = require('../../validator/courseValidate');



module.exports.createCourse = async (req, res) => {
    try {

    const { error, value } = createCourseSchema.validate(req.body);
      if (error) {
        return errorResponse(req, res, 400, error.details[0].message);
    }
    
      const {
        title,
        description,
        learning_objectives,
        isHidden,
        category,
        course_status,
        estimated_duration,
        max_students,
        course_level,
        courseType,
        lockModules,
        price,
        requireFinalQuiz,
        thumbnail,
        created_at,
        updated_at,
        deleted_at,
      } = value; 

  
      const userId = req.user.id; 

      if(req.file) {
        thumbnail = req.file.path;
      }

     
      const courseData = {
        title,
        description,
        learning_objectives,
        isHidden,
        course_status,
        estimated_duration,
        max_students,
        course_level,
        courseType,
        lockModules,
        price,
        requireFinalQuiz,
        thumbnail,
        created_at,
        updated_at,
        deleted_at,
        createdBy: userId,
        updatedBy: userId,
      };
  
      const course = await courseDAO.createCourse({userId, ...courseData}); 
  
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



module.exports.addLearnerToCourse = async (req,res) => {
  try{
    const { course_id, learnerIds } = req.body;
    
    if (!course_id || typeof course_id !== 'string') {
      return res.status(400).json({ error: 'Valid courseId is required' });
    }
    if (!learnerIds || (typeof learnerIds !== 'string' && !Array.isArray(learnerIds))) {
      return res.status(400).json({ error: 'learnerIds must be a string or array' });
    }

    const result = await courseDAO.grantUserCourseAccess({course_id, learnerIds});

    const learnerCount = result.count;
    console.log(`Added ${learnerCount} learners to the course`)
    return successResponse(req, res, result, 201, messages.LEARNER_ADDED_SUCCESSFULLY);

  }
  catch(error){
    console.error('Error creating course:', error);
      const message =
        process.env.NODE_ENV === 'development'
          ? error.message
          : messages.SERVER_ERROR;
      return errorResponse(req, res, 500, message);
  }
}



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


  