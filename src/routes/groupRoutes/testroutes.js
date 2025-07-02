const express = require('express');
const router = express.Router();
const { uploadMediaToCloudinary } = require('../../middleware/uploadMiddleware');

router.post('/test-upload', uploadMediaToCloudinary, (req, res) => {
  console.log('🧪 FILES:', req.files);
  console.log('🧪 BODY:', req.body);
  res.json({ success: true, files: req.files, body: req.body });
});

module.exports = router;
