const prisma = require('../../config/prismaClient'); // Correct relative path

// Get all catalogs (no access check here)
async function getAllCatalogs() {
  return await prisma.catalogs.findMany();
}

// Get all courses in a specific catalog
async function getCoursesInCatalog(catalogId) {
  return await prisma.catalog_courses.findMany({
    where: { catalog_id: catalogId },
    select: {
      course: {
        select: {
          id: true,
          title: true,
        }
      }
    }
  });
}

// ✅ Check if a user has access to a specific catalog
async function checkUserAccess(userId, catalogId) {
  const access = await prisma.user_catalog_access.findFirst({
    where: {
      user_id: userId,
      catalog_id: catalogId,
      status: 'ACTIVE',
      subscription_start: { lte: new Date() },
      subscription_end: { gte: new Date() },
      granted_by: { in: ['MANUAL', 'PAYMENT'] },
    }
  });
  return access !== null;
}

async function createCatalog(data) {
  return await prisma.catalogs.create({
    data,
  });
}

async function addCoursesToCatalog(catalogId, courseIds) {
  const results = []; 

  for (const Scourse_id of courseIds) {
    try {
      // Check if the course already exists in the catalog
      const existing = await prisma.catalog_courses.findFirst({
        where: {
          catalog_id: catalogId,
          course_id: Scourse_id,
        },
      });

      if (!existing) {
        // Create new record in the CatalogCourse join table
        const result = await prisma.catalog_courses.create({
          data: {
            catalog_id: catalogId,
            course_id: Scourse_id,
          },
        });
        results.push(result);
      }
    } catch (err) {
      console.error(`❌ Error while adding course ${course_id} to catalog ${catalog_id}:`, err.message);
      throw err;
    }
  }

  return results;
}

const getCatalogById = async (id) => {
  return await prisma.catalogs.findUnique({
    where: { id }
  });
};

const deleteCatalogById = async (id) => {
  return await prisma.catalogs.delete({
    where: { id }
  });
};

module.exports = {
  getAllCatalogs,
  getCoursesInCatalog,
  checkUserAccess,
  createCatalog,
  addCoursesToCatalog,
  getCatalogById,
  deleteCatalogById,
};
