const catalogDao = require('../../dao/catalog/catalogDao');
<<<<<<< HEAD
const {successResponse, errorResponse} = require('../../utils/apiResponse');
=======
const { successResponse, errorResponse } = require('../../utils/apiResponse');
>>>>>>> 73e138bafa8a7b1d869f602a06552d213a58c09f
const messages = require('../../utils/messages');

async function getAllCatalogs(req, res) {
  try {
    const catalogs = await catalogDao.getAllCatalogs();
    res.json({ catalogs });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
}

async function getCoursesInCatalog(req, res) {
  try {
    const userId = req.user.id;               // Assumes auth middleware adds user info to req
    const catalogId = req.params.catalogId;

    // ✅ Check if the user has access to the catalog
    const hasAccess = await catalogDao.checkUserAccess(userId, catalogId);
    if (!hasAccess) {
      
      return errorResponse(req,res,403,messages.ACCESS_DENIED_PURCHASE_THE_CATALOG)
    }

    // ✅ If access granted, fetch and return the courses
    const courses = await catalogDao.getCoursesInCatalog(catalogId);
    res.json({ "Your accessable courses": courses });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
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
    res.status(500).json({ error: 'Server error' });
  }
}

// Update catalog
async function updateCatalog(req, res) {
  try {
    const catalogId = req.params.catalogId;
    const { name, description, thumbnail, courseIds } = req.body;

    try {
      // If courseIds are provided, remove those courses first
      if (courseIds && Array.isArray(courseIds) && courseIds.length > 0) {
        await catalogDao.removeCoursesFromCatalog(catalogId, courseIds);
      }

      // Update catalog details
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

    // Basic validation
    if (!name) {
      return errorResponse(req, res, 400, messages.CATALOG_NAME_REQUIRED);
    }

    const newCatalog = await catalogDao.createCatalog({
      name,
      description,
    });

    res.status(201).json({ message: 'Catalog created successfully', catalog: newCatalog });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
}

async function addCoursesToCatalog(req, res) {
  try {
    const { catalogId } = req.params;
    const { courseIds } = req.body;

    // if (!Array.isArray(courseIds) || courseIds.length === 0) {
    //   return res.status(400).json({ error: 'courseIds must be a non-empty array' });
    // }

    const addedCourses = await catalogDao.addCoursesToCatalog(catalogId, courseIds);

    res.status(200).json({
      message: 'Courses added to catalog successfully',
      addedCourses,
    });
  } catch (err) {
    console.error('Error adding courses to catalog:', err);
    res.status(500).json({ error: 'Server error' });
  }
}

const deleteCatalog = async (req, res) => {
  try {
    const catalogId = req.params.catalogId; // ✅ Keep as string

    const existingCatalog = await catalogDao.getCatalogById(catalogId);

    if (!existingCatalog) {
      return res.status(404).json({ message: 'Catalog not found' });
    }

    await catalogDao.deleteCatalogById(catalogId);

    return res.status(200).json({ message: 'Catalog deleted successfully' });
  } catch (error) {
    console.error('Error deleting catalog:', error);
    return res.status(500).json({ message: 'Internal server error', error: error.message });
  }
};

module.exports = {
  getAllCatalogs,
  getCoursesInCatalog,
<<<<<<< HEAD
  createCatalog,
  deleteCatalog,
  addCoursesToCatalog
=======
  checkAdminOrInstructor,
  updateCatalog,
  deleteCatalog,
  removeCoursesFromCatalog
>>>>>>> 73e138bafa8a7b1d869f602a06552d213a58c09f
};
