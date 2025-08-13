const express = require('express');
const router = express.Router();
const {verifyToken, accessTo} = require('../../middleware/authMiddleware');
const {getUserAllData} = require('../../controllers/instructor/instructorController')

router.use(verifyToken);

router.post('/getUserAllData',accessTo('admin', 'instructor') , getUserAllData); 

module.exports = router;
