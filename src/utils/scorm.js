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

// Add this at the top of the file to test AWS connection
async function testAWSConnection() {
  try {
    console.log('Testing AWS connection...');
    console.log('AWS Region:', process.env.AWS_REGION);
    console.log('S3 Bucket:', process.env.S3_BUCKET_NAME);
    console.log('AWS Access Key ID exists:', !!process.env.AWS_ACCESS_KEY_ID);
    console.log('AWS Secret Access Key exists:', !!process.env.AWS_SECRET_ACCESS_KEY);
    
    // Test S3 connection by listing buckets
    const buckets = await s3.listBuckets().promise();
    console.log('AWS connection successful, buckets:', buckets.Buckets.map(b => b.Name));
    
    // Test if our specific bucket exists
    const bucketExists = buckets.Buckets.some(b => b.Name === bucketName);
    console.log('Target bucket exists:', bucketExists);
    
    return bucketExists;
  } catch (error) {
    console.error('AWS connection test failed:', error.message);
    return false;
  }
}

// Modify the extractScormToS3 function to test AWS first
async function extractScormToS3(file, uuid) {
  console.log('extractScormToS3: Starting extraction for UUID:', uuid);
  console.log('extractScormToS3: File object keys:', Object.keys(file));
  
  const zipBuffer = file.buffer || file.data;
  console.log('extractScormToS3: Buffer size:', zipBuffer?.length);
  
  console.log('extractScormToS3: Opening ZIP file...');
  const directory = await unzipper.Open.buffer(zipBuffer);
  console.log('extractScormToS3: ZIP opened, files count:', directory.files.length);
  
  const fileList = [];
  let processedCount = 0;

  for (const entry of directory.files) {
    if (entry.type === 'File') {
      processedCount++;
      console.log(`extractScormToS3: Processing file ${processedCount}/${directory.files.length}:`, entry.path);
      
      const s3Key = `scorm/${uuid}/${entry.path}`;
      console.log('extractScormToS3: Getting buffer for:', entry.path);
      const content = await entry.buffer();
      console.log('extractScormToS3: Buffer obtained, size:', content.length);

      console.log('extractScormToS3: Uploading to S3:', s3Key);
      try {
        await s3.upload({
          Bucket: bucketName,
          Key: s3Key,
          Body: content,
          ContentType: getContentType(entry.path),
        }).promise();
        console.log('extractScormToS3: S3 upload completed for:', s3Key);
      } catch (error) {
        console.error('extractScormToS3: S3 upload failed for:', s3Key, error.message);
        throw error;
      }

      fileList.push({ key: s3Key, path: entry.path });
    }
  }

  console.log('extractScormToS3: Extraction completed, total files:', fileList.length);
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
