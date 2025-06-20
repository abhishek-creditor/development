const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const cloudinary = require('../config/cloudinary');
const { errorResponse } = require('../utils/apiResponse');
const messages = require('../utils/messages');

// ==== PROFILE IMAGE UPLOAD (Cloudinary, only JPG/PNG) ====

const imageStorage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: 'profile_uploads',
    allowed_formats: ['jpg', 'jpeg', 'png'],
    transformation: [
      { width: 500, height: 500, crop: 'limit' },
      { quality: 'auto' },
    ],
  },
});

const imageFileFilter = (req, file, cb) => {
  if (!file.originalname.match(/\.(jpg|jpeg|png)$/)) {
    return cb(new Error('Only image files are allowed!'), false);
  }
  cb(null, true);
};

const imageUpload = multer({
  storage: imageStorage,
  fileFilter: imageFileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
}).single('image');

const uploadImageToCloudinary = (req, res, next) => {
  imageUpload(req, res, (err) => {
    if (err instanceof multer.MulterError) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        return errorResponse(req, res, 400, messages.FILE_SIZE_TOO_LARGE);
      }
      return errorResponse(req, res, 400, messages.FILE_UPLOAD_ERROR);
    } else if (err) {
      return errorResponse(req, res, 400, err.message);
    }
    if (!req.file) {
      return errorResponse(req, res, 400, 'Please provide an image file');
    }
    next();
  });
};

// ==== GROUP CHAT MEDIA UPLOAD (Cloudinary, auto-type: image/video/audio/pdf) ====

const mediaStorage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: 'group_chat_media',
    resource_type: 'auto',
  },
});

const mediaUpload = multer({
  storage: mediaStorage,
  limits: { fileSize: 20 * 1024 * 1024 }, // 20MB
}).single('media'); // "media" is field name

const uploadMediaToCloudinary = (req, res, next) => {
  mediaUpload(req, res, (err) => {
    if (err instanceof multer.MulterError) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        return errorResponse(req, res, 400, messages.FILE_SIZE_TOO_LARGE);
      }
      return errorResponse(req, res, 400, messages.FILE_UPLOAD_ERROR);
    } else if (err) {
      return errorResponse(req, res, 400, err.message);
    }
    if (!req.file) {
      return errorResponse(req, res, 400, 'Please provide a valid media file');
    }
    next();
  });
};

// ==== EXPORTS ====

module.exports = {
  uploadImageToCloudinary,
  uploadMediaToCloudinary,
};
