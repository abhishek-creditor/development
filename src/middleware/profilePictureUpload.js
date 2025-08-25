const multer = require('multer');
const { errorResponse } = require('../utils/apiResponse');
const messages = require('../utils/messages');
const { s3 } = require('../utils/s3Utils');

// Store files in memory for direct upload to S3
const storage = multer.memoryStorage();

// File filter for profile pictures
const profilePictureFilter = (req, file, cb) => {
  // Accept only image files
  if (!file.originalname.match(/\.(jpg|jpeg|png|gif|webp)$/i)) {
    return cb(new Error('Only image files (jpg, jpeg, png, gif, webp) are allowed for profile pictures'), false);
  }
  
  // Check file size (5MB limit)
  if (file.size > 5 * 1024 * 1024) {
    return cb(new Error('File size too large. Maximum size is 5MB'), false);
  }
  
  cb(null, true);
};

// Create multer upload instance
const profilePictureUpload = multer({
  storage,
  fileFilter: profilePictureFilter,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB
  }
}).single('profilePicture'); // Form field name should be "profilePicture"

// Error handling middleware
const handleProfilePictureError = (err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return errorResponse(req, res, 400, 'File size too large. Maximum size is 5MB');
    }
    if (err.code === 'LIMIT_UNEXPECTED_FILE') {
      return errorResponse(req, res, 400, 'Please upload a profile picture file');
    }
    return errorResponse(req, res, 400, 'File upload error');
  }
  return errorResponse(req, res, 400, err.message);
};

// Wrapper middleware to handle file upload
const profilePictureUploadMiddleware = (req, res, next) => {
  profilePictureUpload(req, res, (err) => {
    if (err) {
      return handleProfilePictureError(err, req, res, next);
    }
    
    // Check if file was provided
    if (!req.file) {
      return errorResponse(req, res, 400, 'Please provide a profile picture file');
    }
    
    next();
  });
};

module.exports = {
  profilePictureUploadMiddleware,
  handleProfilePictureError,
  s3
}; 