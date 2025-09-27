const { createResource, updateResourceUrl, deleteResource, isScormExists } = require('../../dao/scorm/scormDao');
const { extractScormToS3, getLaunchFileFromFileList, deleteScormFromS3, getContentType } = require('../../utils/scorm');
const AWS = require('aws-sdk');
const { successResponse, errorResponse } = require('../../utils/apiResponse');
const messages = require('../../utils/messages');
const prisma = require('../../config/prismaClient');

const s3 = new AWS.S3({
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  region: process.env.AWS_REGION,
});

// Upload SCORM
async function createResourceController(req, res) {
  try {
    const file = req.file;
    const { module_id, uploaded_by, description } = req.body;

    if (!file || !['application/zip', 'application/x-zip-compressed'].includes(file.mimetype))
      return errorResponse(req, res, 400, messages.INVALID_FILE);

    const exists = await isScormExists(module_id);
    if (exists) return errorResponse(req, res, 400, messages.SCORM_ALREADY_EXITS);

    const resource = await createResource({ module_id, uploaded_by, description, file_size: file.size });
    const fileList = await extractScormToS3(file, resource.id);
    const launchKey = await getLaunchFileFromFileList(resource.id, fileList);

    // Store the S3 key (not a signed URL)
    await updateResourceUrl({ id: resource.id, url: launchKey });

    // Return protected proxy URL for frontend usage
    const relPath = launchKey.substring(`scorm/${resource.id}/`.length);
    const proxyUrl = `/api/scorm/proxy/${resource.id}/${relPath}`;
    return successResponse(req, res, { id: resource.id, url: proxyUrl }, 201, messages.SCORM_UPDATED_SUCCESSFULLY);
  } catch (err) {
    console.error('SCORM upload error:', err);
    return errorResponse(req, res, 500, Error `uploading SCORM: ${err.message}`);
  }
}

// Delete SCORM
async function deleteScorm(req, res) {
  try {
    const { id } = req.params;
    await deleteScormFromS3(id);
    await deleteResource(id);
    return successResponse(req, res, {}, 200, messages.SCORM_DELETED_SUCCESSFULLY);
  } catch (err) {
    console.error('SCORM delete error:', err);
    return errorResponse(req, res, 500, messages.FAILED_TO_DELETE_SCORM);
  }
}

// Launch SCORM (returns protected proxy URL)
async function launchScorm(req, res) {
  try {
    const { lessonId } = req.params; 
    const userId = req.user.id;

    // Load resource to get its module and course
    const resource = await prisma.resource.findUnique({
      where: { id: lessonId },
      include: { modules: true },
    });
    if (!resource || !resource.modules) {
      return res.status(404).json({ success: false, message: 'SCORM resource not found' });
    }

    const courseId = resource.modules.course_id;

    // Access check
    const hasAccess = await prisma.user_course_access.findFirst({
      where: { user_id: userId, course_id: courseId, status: 'ACTIVE' },
    });
    if (!hasAccess) return res.status(403).json({ success: false, message: 'Access denied' });

  // Handle both old full URLs and new S3 keys
let keyFromUrl;

// If it's already an S3 key (starts with 'scorm/'), use it directly
if (resource.url && resource.url.startsWith('scorm/')) {
  keyFromUrl = resource.url;
} else {
  // Parse old full S3 URLs to extract the key
  try {
    const u = new URL(resource.url);
    // Extract path and remove leading slash
    let pathname = u.pathname.replace(/^\/+/, '');
    // For virtual-hosted style URLs (bucket.s3.amazonaws.com/path)
    keyFromUrl = decodeURIComponent(pathname);
  } catch (e) {
    console.warn('Failed to parse stored SCORM URL, falling back to default key pattern:', e.message);
    keyFromUrl = `scorm/${lessonId}/index.html`;
  }
}

if (!keyFromUrl) {
  // Fallback: common pattern where launch file is index.html at SCORM root
  keyFromUrl = `scorm/${lessonId}/index.html`;
}

    // Build proxy URL so existing uploads are protected without re-uploading
    const prefix = `scorm/${lessonId}/`;
    let relPath = keyFromUrl.startsWith(prefix) ? keyFromUrl.substring(prefix.length) : 'index.html';
    const proxyUrl = `/api/scorm/proxy/${lessonId}/${relPath}`;
    return res.json({ success: true, url: proxyUrl });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: 'Error generating launch URL' });
  }
}

// Proxy SCORM with auth/enrollment checks
async function proxyScorm(req, res) {
  try {
    const { resourceId } = req.params;
    let relPath = req.params[0] || '';
    const userId = req.user?.id;

    if (!userId) return res.status(401).json({ message: 'Unauthorized' });

    const resource = await prisma.resource.findUnique({
      where: { id: resourceId },
      include: { modules: true },
    });
    if (!resource?.modules) return res.status(404).json({ message: 'SCORM resource not found' });

    const courseId = resource.modules.course_id;
    const hasAccess = await prisma.user_course_access.findFirst({
      where: { user_id: userId, course_id: courseId, status: 'ACTIVE' },
    });
    if (!hasAccess) return res.status(403).json({ message: 'Access denied' });

    // Resolve launch path when not explicitly provided or likely wrong
    if (!relPath || relPath === 'index.html') {
      try {
        // Derive key from stored URL (which points to the actual launch file)
        const u = new URL(resource.url);
        const bucket = process.env.S3_BUCKET_NAME;
        let keyFromUrl = decodeURIComponent(u.pathname.replace(/^\/+/, ''));
        if (keyFromUrl.startsWith(`${bucket}/`)) {
          keyFromUrl = keyFromUrl.substring(bucket.length + 1);
        }
        const prefix = `scorm/${resourceId}/`;
        if (keyFromUrl.startsWith(prefix)) {
          relPath = keyFromUrl.substring(prefix.length);
        }
      } catch (e) {
        // ignore; will fallback below
      }
      if (!relPath) {
        relPath = 'index.html';
      }
    }

    // If a directory path is requested, serve its index.html
    if (relPath.endsWith('/')) {
      relPath = `${relPath}index.html`;
    }

    const Key = `scorm/${resourceId}/${relPath}`;
    res.setHeader('Content-Type', getContentType(relPath));
    res.setHeader('Cache-Control', 'no-store');

    const stream = s3.getObject({ Bucket: process.env.S3_BUCKET_NAME, Key }).createReadStream();
    stream.on('error', (e) => {
      console.error('SCORM proxy stream error:', e.message);
      if (!res.headersSent) res.status(404).end();
    });
    stream.pipe(res);
  } catch (err) {
    console.error('SCORM proxy error:', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
}

module.exports = {
  createResourceController,
  deleteScorm,
  launchScorm,
  proxyScorm,
};