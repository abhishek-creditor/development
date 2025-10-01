const express = require('express');
const router = express.Router({mergeParams : true});
const modulesController = require('../../controllers/modules/modulesController');
const {verifyToken, accessTo} = require('../../middleware/authMiddleware');

router.use(verifyToken);

//create module
router.post('/create',accessTo('instructor','admin') , modulesController.createModule);  
router.put('/:moduleid/update',accessTo('instructor','admin') , modulesController.updateModule); 
router.delete('/:moduleid/delete',accessTo('instructor','admin') , modulesController.deleteModule); 
router.get('/:moduleid/view', modulesController.viewModule)

// GET all modules
router.get('/getAllModules', modulesController.getModulesByCourseId);
//api to fetch all lesson unlocked by user
router.get('/getUserModulesByUserId/:userId',modulesController.getUnlockedModulesByUser);

// mark module as completed for a user
router.post('/:moduleid/mark-complete', modulesController.markModuleAsCompleted );

module.exports = router;
