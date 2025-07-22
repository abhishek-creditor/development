const modulesDao = require('../../dao/modules/modulesDao');

const getAllModules = async (req, res) => {
  try {
    const modules = await modulesDao.fetchAllModules();

    return successResponse(req, res, 200, 'Modules fetched successfully', modules);
  } catch (error) {
    console.error('Error fetching modules:', error);
    return errorResponse(req, res, 500, 'Internal Server Error');
  }
};

module.exports = {
  getAllModules,
};
