const express = require('express');
const router = express.Router();
const catalogController = require('../../controllers/catalog/catalogController');

router.get('/', catalogController.getAllCatalogs);


router.get('/:catalogId/courses', catalogController.getCoursesInCatalog);

module.exports = router;
