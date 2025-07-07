const multer = require('multer');
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const cloudinary = require('../config/cloudinary');
const { errorResponse } = require('../utils/apiResponse');
const messages = require('../utils/messages');
const profileStorage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: 'profile_images',
    resource_type: 'image',
    allowed_formats: ['jpg', 'jpeg', 'png'],
  },
});
const profileUpload = multer({ storage: profileStorage }).single('image');

const uploadMiddleware = (req, res, next) => {
  profileUpload(req, res, (err) => {
    if (err instanceof multer.MulterError) {
      return errorResponse(res, 400, messages.FILE_UPLOAD_ERROR);
    } else if (err) {
      return errorResponse(res, 400, err.message);
    }
    if (!req.file) {
      return errorResponse(res, 400, 'Please provide a valid image file');
    }
    next();
  });
};
const mediaStorage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: 'group_chat_media',
    resource_type: 'auto',
  },
});
const mediaUpload = multer({ storage: mediaStorage }).single('media');

const uploadMediaToCloudinary = (req, res, next) => {
  mediaUpload(req, res, (err) => {
    if (err instanceof multer.MulterError) {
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
const ticketStorage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: 'support_tickets',
    allowed_formats: ['jpg', 'png', 'pdf', 'zip'],
    resource_type: 'auto',
  },
});
const ticketUpload = multer({ storage: ticketStorage });
module.exports = {
  uploadMiddleware,
  uploadMediaToCloudinary,
  ticketUpload
};