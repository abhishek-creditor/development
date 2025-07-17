const prisma = require('../../config/prismaClient');
const messages = require('../../utils/messages');


async function getAllCatalogs() {
  return await prisma.catalogs.findMany();
}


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


async function createCatalog(data) {
  return await prisma.catalogs.create({
    data,
  });
}


async function addCoursesToCatalog(catalogId, courseIds) {
  const results = []; 
  for (const Scourse_id of courseIds) {
    try {
      const existing = await prisma.catalog_courses.findFirst({
        where: {
          catalog_id: catalogId,
          course_id: Scourse_id,
        },
      });

      if (!existing) {
        const result = await prisma.catalog_courses.create({
          data: {
            catalog_id: catalogId,
            course_id: Scourse_id,
          },
        });
        results.push(result);
      }
    } catch (err) {
      console.error(`Error while adding course ${course_id} to catalog ${catalog_id}:`, err.message);
      throw err;
    }
  }
  return results;
}


async function updateCatalog(catalogId, updateData) {
  const areValid = await validateCatalogStatus(catalogId);
  if (!areValid) {
    throw new Error(messages.UPDATE_COURSES_ERROR);
  }

  return await prisma.catalogs.update({
    where: { id: catalogId },
    data: {
      name: updateData.name,
      description: updateData.description,
      thumbnail: updateData.thumbnail,
      updated_at: new Date()
    }
  });
}


async function removeCoursesFromCatalog(catalogId, courseIds) {
  const areValid = await validateCatalogStatus(catalogId);
  if (!areValid) {
    throw new Error(messages.REMOVE_COURSES_ERROR);
  }

  return await prisma.catalog_courses.deleteMany({
    where: {
      catalog_id: catalogId,
      course_id: {
        in: courseIds
      }
    }
  });
}


async function deleteCatalog(catalogId) {
  const areValid = await validateCatalogStatus(catalogId);
  if (!areValid) {
    throw new Error(messages.DELETE_COURSES_ERROR);
  }

  return await prisma.catalogs.delete({
    where: { id: catalogId }
  });
}

module.exports = {
  getAllCatalogs,
  getCoursesInCatalog,
  createCatalog,
  addCoursesToCatalog,
  updateCatalog,
  removeCoursesFromCatalog,
  deleteCatalog
};
