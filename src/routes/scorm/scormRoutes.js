const express = require('express');
const router = express.Router();
const scormController = require('../../controllers/scorm/scormController');
// const { verifyToken } = require('../../middleware/authMiddleware');
const {scormUpload} = require('../../middleware/multerAws');

// router.use(verifyToken);

// Upload SCORM
router.post('/upload', scormUpload, scormController.createResourceController);

// Delete SCORM
router.delete('/:id', scormController.deleteScorm);

// Launch SCORM (pre-signed URL)
router.get('/launch/:lessonId', scormController.launchScorm);

// Proxy SCORM assets with auth + enrollment checks
router.get('/proxy/:resourceId/*', scormController.proxyScorm);

module.exports = router;