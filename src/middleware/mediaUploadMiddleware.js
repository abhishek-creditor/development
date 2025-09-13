// src/middlewares/mediaUploadMiddleware.js
const multer = require("multer");
const { errorResponse } = require("../utils/apiResponse");
const { s3 } = require("../utils/s3Utils");

// Store files in memory (buffer) for S3 upload
const storage = multer.memoryStorage();

// Allow both images & videos & docs
const mediaFileFilter = (req, file, cb) => {
  const allowed = [
    "image/jpeg",
    "image/png",
    "image/gif",
    "image/webp",
    "video/mp4",
    "video/mpeg",
    "application/pdf",
    "application/zip"
  ];
  if (!allowed.includes(file.mimetype)) {
    return cb(new Error("Only image, video, pdf, zip files are allowed"), false);
  }
  cb(null, true);
};

const mediaUpload = multer({
  storage,
  fileFilter: mediaFileFilter,
  limits: {
    fileSize: 50 * 1024 * 1024, // 50MB
  },
}).single("media"); // frontend field name should be "media"

// Error handling middleware
const handleMediaError = (err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    if (err.code === "LIMIT_FILE_SIZE") {
      return errorResponse(req, res, 400, "File size too large. Maximum size is 50MB");
    }
    if (err.code === "LIMIT_UNEXPECTED_FILE") {
      return errorResponse(req, res, 400, "Unexpected file type");
    }
    return errorResponse(req, res, 400, "File upload error");
  }
  return errorResponse(req, res, 400, err.message);
};

// Wrapper
const mediaUploadMiddleware = (req, res, next) => {
  mediaUpload(req, res, (err) => {
    if (err) {
      return handleMediaError(err, req, res, next);
    }
    next();
  });
};

module.exports = {
  mediaUploadMiddleware,
  handleMediaError,
  s3,
};
