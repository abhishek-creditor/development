const express = require('express');
const router = express.Router();
const scormController = require('../../controllers/scorm/scormController');
const { scormUpload } = require('../../middleware/multerAws');
// const { verifyToken } = require('../../middleware/authMiddleware');

// Optional: enable authentication
// router.use(verifyToken);

// Upload SCORM (module-based)
router.post('/upload', scormUpload, scormController.createResourceController);

// Delete SCORM by resource ID
router.delete('/:id', scormController.deleteScorm);

// Launch SCORM by module ID (returns direct S3 URL)
router.get('/launch/:moduleId', scormController.launchScorm);

module.exports = router;
