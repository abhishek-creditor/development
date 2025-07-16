const catalogDao = require('../../dao/catalog/catalogDao');
const {successResponse, errorResponse} = require('../../utils/apiResponse');
const messages = require('../../utils/messages');

async function getAllCatalogs(req, res) {
  try {
    const catalogs = await catalogDao.getAllCatalogs();
    res.json({ catalogs });
  } catch (err) {
    console.error(err);
    return errorResponse(req, res, 500, messages.INTERNAL_SERVER_ERROR);
  }
}

async function getCoursesInCatalog(req, res) {
  try {
    const userId = req.user.id;               
    const catalogId = req.params.catalogId;
    const hasAccess = await catalogDao.checkUserAccess(userId, catalogId);
    if (!hasAccess) {
      
      return errorResponse(req,res,403,messages.ACCESS_DENIED_PURCHASE_THE_CATALOG)
    }
    const courses = await catalogDao.getCoursesInCatalog(catalogId);
    res.json({ "Your accessable courses": courses });
  } catch (err) {
    console.error(err);
    return errorResponse(req, res, 500, messages.INTERNAL_SERVER_ERROR);
  }
}
async function checkAdminOrInstructor(req, res, next) {
  try {
    const userId = req.user.id;
    const userRole = await catalogDao.checkUserRole(userId);
    
    if (!userRole) {
      return errorResponse(req, res, 403, messages.UNAUTHORIZED);

    }
    next();
  } catch (err) {
    console.error(err);
    return errorResponse(req, res, 500, messages.INTERNAL_SERVER_ERROR);
  }
}


async function updateCatalog(req, res) {
  try {
    const catalogId = req.params.catalogId;
    const { name, description, thumbnail, courseIds } = req.body;

    try {
      if (courseIds && Array.isArray(courseIds) && courseIds.length > 0) {
        await catalogDao.removeCoursesFromCatalog(catalogId, courseIds);
      }
      const updatedCatalog = await catalogDao.updateCatalog(catalogId, {
        name,
        description,
        thumbnail
      });

      return successResponse(req, res, updatedCatalog, 200, messages.CATALOG_UPDATED_SUCCESSFULLY);
    } catch (error) {
      if (error.message.includes('DRAFT status')) {
        return errorResponse(req, res, 403, error.message);
      }
      throw error;
    }
  } catch (err) {
    console.error(err);
    if (err.code === 'P2002') {
      return errorResponse(req, res, 400, messages.CATALOG_NAME_ALREADY_EXISTS);
    }
    return errorResponse(req, res, 500, messages.SERVER_ERROR);
  }
}

// Delete catalog
async function deleteCatalog(req, res) {
  try {
    const catalogId = req.params.catalogId;

    try {
      await catalogDao.deleteCatalog(catalogId);
      return successResponse(req, res, null, 200, messages.CATALOG_DELETED_SUCCESSFULLY);
    } catch (error) {
      if (error.message.includes('DRAFT status')) {
        return errorResponse(req, res, 403, error.message);
      }
      throw error;
    }
  } catch (err) {
    console.error(err);
    return errorResponse(req, res, 500, messages.SERVER_ERROR);
  }
}

// Remove courses from catalog
async function removeCoursesFromCatalog(req, res) {
  try {
    const catalogId = req.params.catalogId;
    const { courseIds } = req.body;

    if (!courseIds || !Array.isArray(courseIds) || courseIds.length === 0) {
      return errorResponse(req, res, 400, 'Course IDs array is required');
    }

    try {
      await catalogDao.removeCoursesFromCatalog(catalogId, courseIds);
      return successResponse(req, res, null, 200, 'Courses removed from catalog successfully');
    } catch (error) {
      if (error.message.includes('DRAFT status')) {
        return errorResponse(req, res, 403, error.message);
      }
      throw error;
    }
  } catch (err) {
    console.error(err);
    return errorResponse(req, res, 500, messages.SERVER_ERROR);
  }
}

async function createCatalog(req, res) {
  try {
    const { name, description } = req.body;
    if (!name) {
      return errorResponse(req, res, 400, messages.CATALOG_NAME_REQUIRED);
    }
    const newCatalog = await catalogDao.createCatalog({
      name,
      description,
    });

   return successResponse(req, res, { catalog: newCatalog }, 201, messages.CATALOG_CREATED);
  } catch (err) {
    console.error(err);
    return errorResponse(req, res, 500, messages.INTERNAL_SERVER_ERROR);
  }
}

async function addCoursesToCatalog(req, res) {
  try {
    const { catalogId } = req.params;
    const { courseIds } = req.body;
    const addedCourses = await catalogDao.addCoursesToCatalog(catalogId, courseIds);
    return successResponse(req, res, addedCourses, 200, messages.COURSES_ADDED_TO_CATALOG);
  } catch (err) {
    console.error('Error adding courses to catalog:', err);
    return errorResponse(req, res, 500, messages.INTERNAL_SERVER_ERROR);
  }
}


module.exports = {
  getAllCatalogs,
  getCoursesInCatalog,
  createCatalog,
  deleteCatalog,
  addCoursesToCatalog,
  checkAdminOrInstructor,
  updateCatalog,
  removeCoursesFromCatalog
};
