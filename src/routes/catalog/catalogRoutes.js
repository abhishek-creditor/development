const express = require('express');
const router = express.Router();
const catalogController = require('../../controllers/catalog/catalogController');
const {verifyToken} = require('../../middleware/authMiddleware');



router.use(verifyToken);

router.get('/', catalogController.getAllCatalogs);


router.get('/:catalogId/courses', catalogController.getCoursesInCatalog);


router.post('/createCatalog', catalogController.createCatalog);

router.post('/:catalogId/addcourses', catalogController.addCoursesToCatalog);

router.delete('/:catalogId/Deletecatalog', catalogController.deleteCatalog);

//this is the instructor routes



module.exports = router;
