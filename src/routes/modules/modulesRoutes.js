const express = require('express');
const router = express.Router();
const modulesController = require('../../controllers/modules/modulesController');

// GET all modules
router.get('/allmodules', modulesController.getAllModules);

module.exports = router;
