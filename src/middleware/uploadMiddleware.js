const multer = require('multer');
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const cloudinary = require('../config/cloudinary');
const { errorResponse } = require('../utils/apiResponse');
const messages = require('../utils/messages');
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
}).single('media');
const uploadMediaToCloudinary = (req, res, next) => {
  mediaUpload(req, res, (err) => {
    if (err instanceof multer.MulterError) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        return errorResponse(res, 400, messages.FILE_SIZE_TOO_LARGE);
      }
      return errorResponse(res, 400, messages.FILE_UPLOAD_ERROR);
    } else if (err) {
      return errorResponse(res, 400, err.message);
    }
    if (!req.file) {
      return errorResponse(res, 400, 'Please provide a valid media file');
    }
    next();
  });
};
module.exports = {
  uploadMediaToCloudinary,
};
