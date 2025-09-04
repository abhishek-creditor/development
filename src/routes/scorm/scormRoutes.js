const express = require('express');
const router = express.Router();


const scormController = require('../../controllers/scorm/scormController');
const { verifyToken } = require('../../middleware/authMiddleware');
const {scormUpload} = require('../../middleware/multerAws'); // Your multer config

// Secure routes
router.use(verifyToken);

// Upload SCORM file
router.post('/upload_scorm', scormUpload, scormController.createResourceController);

// Delete SCORM resource
router.delete('/deleteScorm/:id', scormController.deleteScorm);

module.exports = router;
