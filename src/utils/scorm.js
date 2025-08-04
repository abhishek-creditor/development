const unzipper = require('unzipper');
const path = require('path');
const xml2js = require('xml2js');
const AWS = require('aws-sdk');

const s3 = new AWS.S3({
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  region: process.env.AWS_REGION,
});

const bucketName = process.env.S3_BUCKET_NAME;

function getContentType(filename) {
  const ext = path.extname(filename).toLowerCase();
  if (ext === '.html') return 'text/html';
  if (ext === '.css') return 'text/css';
  if (ext === '.js') return 'application/javascript';
  if (ext === '.xml') return 'application/xml';
  if (ext === '.jpg' || ext === '.jpeg') return 'image/jpeg';
  if (ext === '.png') return 'image/png';
  if (ext === '.zip') return 'application/zip';
  return 'application/octet-stream';
}

// Modify the extractScormToS3 function to test AWS first
async function extractScormToS3(file, uuid) {
  console.log('extractScormToS3: Starting extraction for UUID:', uuid);
  
  const zipBuffer = file.buffer || file.data;
  const directory = await unzipper.Open.buffer(zipBuffer);

  const fileList = [];

  // ✅ Get total number of files to be uploaded
  const filesToUpload = directory.files.filter(f => f.type === 'File');
  const totalFiles = filesToUpload.length;

  let uploadedCount = 0;

  for (const entry of filesToUpload) {
    const s3Key = `scorm/${uuid}/${entry.path}`;
    const content = await entry.buffer();

    try {
      await s3.upload({
        Bucket: bucketName,
        Key: s3Key,
        Body: content,
        ContentType: getContentType(entry.path),
      }).promise();

      uploadedCount++;
      console.log(`Uploaded ${uploadedCount}/${totalFiles}: ${entry.path}`);
    } catch (error) {
      console.error(` Failed to upload ${entry.path}:`, error.message);
      throw error;
    }

    fileList.push({ key: s3Key, path: entry.path });
  }

  console.log(`SCORM extraction completed. Total uploaded: ${uploadedCount}/${totalFiles}`);
  return fileList;
}

async function parseManifest(xml) {
  const result = await xml2js.parseStringPromise(xml);
  const resources = result?.manifest?.resources?.[0]?.resource;
  if (!resources || resources.length === 0) return null;
  return resources[0]?.['$']?.href || null;
}

async function getLaunchFileFromFileList(uuid, fileList) {
  const basePath = `scorm/${uuid}/`;

  // Prefer index.html
  const indexFile = fileList.find(f => f.path.toLowerCase().endsWith('index.html'));
  if (indexFile) return indexFile.key;

  // Parse imsmanifest.xml
  const manifestFile = fileList.find(f => f.path.toLowerCase().endsWith('imsmanifest.xml'));
  if (manifestFile) {
    const manifestObj = await s3.getObject({ Bucket: bucketName, Key: manifestFile.key }).promise();
    const href = await parseManifest(manifestObj.Body.toString());
    if (href) {
      const match = fileList.find(f => f.path.endsWith(href));
      if (match) return match.key;
    }
  }

  // Fallback to any .html file
  const htmlFile = fileList.find(f => f.path.toLowerCase().endsWith('.html'));
  if (htmlFile) return htmlFile.key;

  throw new Error('No valid HTML launch file found in SCORM package.');
}

async function deleteScormFromS3(uuid) {
  const listParams = {
    Bucket: bucketName,
    Prefix: `scorm/${uuid}/`,
  };

  const listedObjects = await s3.listObjectsV2(listParams).promise();
  if (!listedObjects.Contents || listedObjects.Contents.length === 0) return;

  const deleteParams = {
    Bucket: bucketName,
    Delete: {
      Objects: listedObjects.Contents.map(obj => ({ Key: obj.Key })),
    },
  };

  await s3.deleteObjects(deleteParams).promise();
}

module.exports = {
  extractScormToS3,
  getLaunchFileFromFileList,
  deleteScormFromS3,
};
