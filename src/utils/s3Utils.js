const AWS = require('aws-sdk');

// Configure AWS S3
const s3 = new AWS.S3({
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  region: process.env.AWS_PROFILE_REGION,
});

const bucketName = process.env.S3_PROFILE_BUCKET_NAME;
const profileFolder = process.env.AWS_PROFILE_PICTURE_FOLDER || '';

/**
 * Upload file to S3
 * @param {Buffer} fileBuffer - File buffer
 * @param {string} fileName - File name with path
 * @param {string} contentType - MIME type
 * @param {Object} metadata - Additional metadata
 * @returns {Promise<Object>} Upload result
 */
const uploadToS3 = async (fileBuffer, fileName, contentType, metadata = {}) => {
  const uploadParams = {
    Bucket: bucketName,
    Key: `${profileFolder}${fileName}`,
    Body: fileBuffer,
    ContentType: contentType,
    // ACL: 'public-read',
    Metadata: metadata
  };

  return await s3.upload(uploadParams).promise();
};

/**
 * Delete file from S3
 * @param {string} key - S3 object key
 * @returns {Promise<Object>} Delete result
 */
const deleteFromS3 = async (key) => {
  const deleteParams = {
    Bucket: bucketName,
    Key: key
  };

  return await s3.deleteObject(deleteParams).promise();
};

/**
 * Extract S3 key from URL
 * @param {string} url - S3 URL
 * @returns {string|null} S3 key
 */
const extractS3KeyFromUrl = (url) => {
  if (!url || !url.includes('amazonaws.com')) {
    return null;
  }
  
  try {
    const urlParts = url.split('.com/');
    const key = urlParts[1] || null;
    return key ? decodeURIComponent(key) : null;
  } catch (error) {
    return null;
  }
};

/**
 * Generate unique filename for profile pictures
 * @param {string} userId - User ID
 * @param {string} originalName - Original file name
 * @returns {string} Unique filename
 */
const generateProfilePictureFileName = (userId, originalName) => {
  const fileExtension = originalName.split('.').pop().toLowerCase();
  const timestamp = Date.now();
  const randomString = Math.random().toString(36).substring(2);
  return `profile-pictures/${userId}/${timestamp}-${randomString}.${fileExtension}`;
};

/**
 * Get S3 URL for a given key
 * @param {string} key - S3 object key
 * @returns {string} S3 URL
 */
const getS3Url = (key) => {
  return `https://${bucketName}.s3.${process.env.AWS_REGION}.amazonaws.com/${key}`;
};

module.exports = {
  s3,
  bucketName,
  uploadToS3,
  deleteFromS3,
  extractS3KeyFromUrl,
  generateProfilePictureFileName,
  getS3Url
}; 