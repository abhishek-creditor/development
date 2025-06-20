const express = require('express');
const router = express.Router();
const catalogController = require('../../controllers/catalog/catalogController');
const {verifyToken,accessTo} = require('../../middleware/authMiddleware');


router.use(verifyToken);

router.get('/', catalogController.getAllCatalogs);


router.get('/:catalogId/courses', catalogController.getCoursesInCatalog);


router.post('/createCatalog',accessTo('admin'), catalogController.createCatalog);

router.post('/:catalogId/addcourses',accessTo('admin'), catalogController.addCoursesToCatalog);

router.delete('/:catalogId/Deletecatalog',accessTo('admin'), catalogController.deleteCatalog);

//this is the instructor routes



module.exports = router;
