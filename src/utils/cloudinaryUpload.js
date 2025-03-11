const cloudinary = require('../config/cloudinaryConfig');

/**
 * Uploads an image to Cloudinary.
 * @param {Buffer} imageBuffer - The image buffer received from Multer.
 * @returns {Promise<object>} - The Cloudinary upload result.
 */
const uploadImage = async (imageBuffer) => {
  try {
    const result = await cloudinary.uploader.upload(imageBuffer, {
      resource_type: 'auto',  // This tells Cloudinary to automatically detect file type (image/video)
      folder: 'user_profiles', // Cloudinary folder where the images will be stored
      allowed_formats: ['jpg', 'jpeg', 'png', 'gif'],  // Allowed formats
    });

    return result;  // This contains the image URL and other details from Cloudinary.
  } catch (error) {
    console.error('Error uploading image to Cloudinary:', error);
    throw new Error('Error uploading image');
  }
};

module.exports = uploadImage;
