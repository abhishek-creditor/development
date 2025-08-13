const multer = require('multer');

// Store files in memory for direct upload to S3
const storage = multer.memoryStorage();

const scormFileFilter = (req, file, cb) => {
  if (!file.originalname.match(/\.zip$/i)) {
    return cb(new Error('Only ZIP files are allowed for SCORM uploads'), false);
  }
  cb(null, true);
};

const scormUpload = multer({
  storage,
  fileFilter: scormFileFilter
}).single('scorm'); // Form field name should be "scorm"

module.exports = scormUpload;
