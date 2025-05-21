const prisma = require('../../config/prismaClient'); // Correct relative path from dao/catalog/catalogDao.js

async function getAllCatalogs() {
  return await prisma.catalogs.findMany();
}

async function getCoursesByCatalogId(catalogId) {
  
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

async function checkUserAccess(userId, catalogId) {
  const access = await prisma.user_catalog_access.findFirst({
    where: {
      user_id: userId,
      catalog_id: catalogId,
      access_start_date: { lte: new Date() },
      access_end_date: { gte: new Date() }
    }
  });
  return access !== null;
}

module.exports = {
  getAllCatalogs,
  getCoursesByCatalogId,
  checkUserAccess,
};
