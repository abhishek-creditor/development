const express = require('express');
const router = express.Router();
const { uploadFileToLocal } = require('../middleware/uploadMiddleware');

router.post('/upload', uploadFileToLocal, (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'File not uploaded' });
  res.status(200).json({
    message: 'File uploaded successfully',
    fileUrl: `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`,
  });
});

module.exports = router;
