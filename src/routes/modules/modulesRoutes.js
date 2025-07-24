const express = require('express');
const router = express.Router({mergeParams : true});
const modulesController = require('../../controllers/modules/modulesController');

//create module
router.post('/create', modulesController.createModule);
router.put('/:moduleid/update', modulesController.updateModule);
router.delete('/:moduleid/delete', modulesController.deleteModule);
router.get('/:moduleid/view', modulesController.viewModule)

// GET all modules
router.get('/getAllModules', modulesController.getModulesByCourseId);


module.exports = router;
