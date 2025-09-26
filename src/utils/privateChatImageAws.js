const AWS = require('aws-sdk');

// Configure AWS S3
const s3 = new AWS.S3({
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  region: process.env.AWS_PROFILE_REGION,
});

const bucketName = process.env.S3_PROFILE_BUCKET_NAME;
const PrivateChatMediaFolder = process.env.PRIVATE_CHAT_MEDIA_FOLDER;


const uploadToS3 = async (fileBuffer, fileName, contentType, metadata = {}) => {
  const uploadParams = {
    Bucket: bucketName,
    Key: `${PrivateChatMediaFolder}/${fileName}`,
    Body: fileBuffer,
    ContentType: contentType,
    // ACL: 'public-read',
    Metadata: metadata
  };

  return await s3.upload(uploadParams).promise();
};


module.exports = {
    uploadToS3,

}
