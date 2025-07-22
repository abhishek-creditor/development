const modulesDao = require('../../dao/modules/modulesDao');
const messages = require('../../utils/messages');
const { successResponse, errorResponse } = require('../../utils/apiResponse');


const getModulesByCourseId = async (req, res) => {
  const { courseId } = req.params;
  try {
    if (!courseId) {
      return errorResponse(req, res, 400, messages.COURSE_ID_REQUIRED);
    }
    const modules = await modulesDao.fetchModulesByCourseId(courseId);
    return successResponse(req, res, modules, 200, messages.FETCH_ALL_MODULES_SUCCESS);
  } catch (error) {
    console.error('Error fetching modules:', error);
    return errorResponse(req, res, 500, messages.SERVER_ERROR);
  }
};


module.exports = {
  getModulesByCourseId,
};
