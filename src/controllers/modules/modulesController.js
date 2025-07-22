const modulesDao = require('../../dao/modules/modulesDao');
const messages = require('../../utils/messages');
const { successResponse, errorResponse } = require('../../utils/apiResponse');

const getAllModules = async (req, res) => {
  try {
    const modules = await modulesDao.fetchAllModules();

    return successResponse(req, res, 200, modules,messages.FETCH_ALL_MODULES_SUCCESS);
  } catch (error) {
    console.error('Error fetching modules:', error);
    return errorResponse(req, res, 500, messages.SERVER_ERROR);
  }
};

module.exports = {
  getAllModules,
};
