const catalogDao = require('../../dao/catalog/catalogDao');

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
    const userId = req.user.id;           
    const catalogId = req.params.catalogId;

   

    const courses = await catalogDao.getCoursesByCatalogId(catalogId);
    res.json({ courses });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
}

module.exports = {
  getAllCatalogs,
  getCoursesInCatalog,
};
