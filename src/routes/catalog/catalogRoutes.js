const express = require('express');
const router = express.Router();
const { verifyToken ,accessTo} = require('../../middleware/authMiddleware');
const catalogController = require('../../controllers/catalog/catalogController');
const {verifyToken,accessTo} = require('../../middleware/authMiddleware');


router.use(verifyToken);


// Apply auth middleware to all routes
router.use(verifyToken);

router.get('/', catalogController.getAllCatalogs);
router.get('/:catalogId/courses', catalogController.getCoursesInCatalog);


router.post('/createCatalog',accessTo('admin'), catalogController.createCatalog);

router.post('/:catalogId/addcourses',accessTo('admin'), catalogController.addCoursesToCatalog);

router.delete('/:catalogId/Deletecatalog',accessTo('admin'), catalogController.deleteCatalog);

//this is the instructor routes


//admin and instructor protected routes.


router.delete('/:catalogId/courses', accessTo('admin'), catalogController.removeCoursesFromCatalog);
router.put('/:catalogId', accessTo('admin','instructor'), catalogController.updateCatalog);
router.delete('/:catalogId', accessTo('admin'), catalogController.deleteCatalog);


module.exports = router;
