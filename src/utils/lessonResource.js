const { v4: uuidv4 } = require("uuid");
const { S3Client, PutObjectCommand, DeleteObjectCommand } = require("@aws-sdk/client-s3");

const s3 = new S3Client({ region: process.env.AWS_REGION });

function sanitizeFilename(filename) {
  return filename
    .replace(/\s+/g, "_")              
    .replace(/[^a-zA-Z0-9._-]/g, ""); 
}

async function uploadToS3(file, folder = "lesson-resources") {
  const safeName = sanitizeFilename(file.originalname);
  const uniqueName = `${uuidv4()}-${safeName}`;
  const fileKey = `${folder}/${uniqueName}`;

  const params = {
    Bucket: process.env.S3_BUCKET_NAME,
    Key: fileKey,
    Body: file.buffer,
    ContentType: file.mimetype,
  };

  await s3.send(new PutObjectCommand(params));

   return `https://${process.env.S3_BUCKET_NAME}.s3.${process.env.AWS_REGION}.amazonaws.com/${encodeURIComponent(fileKey)}`;
}

async function deleteFromS3(fileUrl) {
  const fileKey = fileUrl.split(".com/")[1];
  const params = {
    Bucket: process.env.S3_BUCKET_NAME,
    Key: fileKey,
  };

  await s3.send(new DeleteObjectCommand(params));
  return true;
}

async function replaceInS3(file, oldFileUrl, folder = "lesson-resources") {
  if (oldFileUrl) {
    try {
      await deleteFromS3(oldFileUrl); 
    } catch (err) {
      console.warn("Failed to delete old file:", err.message);
    }
  }

 
  return await uploadToS3(file, folder);
}

module.exports = { uploadToS3, deleteFromS3, replaceInS3,sanitizeFilename };
