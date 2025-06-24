const express = require('express');
const router = express.Router();
const adminController = require('../../controllers/group/adminController');

router.get('/', adminController.getAllGroupAdmins);

module.exports = router;
