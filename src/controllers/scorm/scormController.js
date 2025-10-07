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

    await updateResourceUrl({ id: resource.id, url: launchKey });

    const relPath = launchKey.substring(`scorm/${resource.id}/`.length);
    const proxyUrl = `/api/scorm/proxy/${resource.id}/${relPath}`;
    return successResponse(req, res, { id: resource.id, url: proxyUrl }, 201, messages.SCORM_UPDATED_SUCCESSFULLY);

  } catch (err) {
    console.error('SCORM upload error:', err);
    return errorResponse(req, res, 500, `Error uploading SCORM: ${err.message}`);
  }
}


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


async function launchScorm(req, res) {
  try {
    const { lessonId } = req.params;
    const userId = req.user.id;

    const resource = await prisma.resource.findUnique({
      where: { id: lessonId },
      include: { modules: true },
    });

    if (!resource || !resource.modules) {
      return res.status(404).json({ success: false, message: 'SCORM resource not found' });
    }

    const moduleId = resource.module_id;
    const courseId = resource.modules.course_id;

    // Check access: module-level OR course-level
    // const hasModuleAccess = await prisma.user_module_access.findFirst({
    //   where: { user_id: userId, module_id: moduleId, status: 'ACTIVE' },
    // });

    // const hasCourseAccess = await prisma.user_course_access.findFirst({
    //   where: { user_id: userId, course_id: courseId, status: 'ACTIVE' },
    // });

    // console.log('[SCORM Access Check]', { userId, moduleId, courseId, hasModuleAccess: !!hasModuleAccess, hasCourseAccess: !!hasCourseAccess });

    // if (!hasModuleAccess && !hasCourseAccess) {
    //   return res.status(403).json({ success: false, message: 'Access denied' });
    // }

    // Determine SCORM key
    let keyFromUrl = '';
    if (resource.url && resource.url.startsWith('scorm/')) {
      keyFromUrl = resource.url;
    } else {
      try {
        const u = new URL(resource.url);
        let pathname = u.pathname.replace(/^\/+/, '');
        keyFromUrl = decodeURIComponent(pathname);
      } catch (e) {
        console.warn('Failed to parse stored SCORM URL, using default key:', e.message);
        keyFromUrl = `scorm/${lessonId}/index.html`;
      }
    }

    if (!keyFromUrl) keyFromUrl = `scorm/${lessonId}/index.html`;

    const prefix = `scorm/${lessonId}/`;
    const relPath = keyFromUrl.startsWith(prefix) ? keyFromUrl.substring(prefix.length) : 'index.html';
    const proxyUrl = `/api/scorm/proxy/${lessonId}/${relPath}`;

    return res.json({ success: true, url: proxyUrl });

  } catch (err) {
    console.error('launchScorm error:', err);
    return res.status(500).json({ success: false, message: 'Error generating launch URL' });
  }
}


async function proxyScorm(req, res) {
  try {
    const { resourceId } = req.params;
    let relPath = req.params[0] || '';
    // const userId = req.user?.id;

    // if (!userId) return res.status(401).json({ message: 'Unauthorized' });

    const resource = await prisma.resource.findUnique({
      where: { id: resourceId },
      include: { modules: true },
    });

    if (!resource?.modules) return res.status(404).json({ message: 'SCORM resource not found' });

    const moduleId = resource.module_id;
    const courseId = resource.modules.course_id;

    // const hasModuleAccess = await prisma.user_module_access.findFirst({
    //   where: { user_id: userId, module_id: moduleId, status: 'ACTIVE' },
    // });

    // const hasCourseAccess = await prisma.user_course_access.findFirst({
    //   where: { user_id: userId, course_id: courseId, status: 'ACTIVE' },
    // });

    // console.log('[SCORM Proxy Access Check]', { userId, moduleId, courseId, hasModuleAccess: !!hasModuleAccess, hasCourseAccess: !!hasCourseAccess });

    // if (!hasModuleAccess && !hasCourseAccess) {
    //   return res.status(403).json({ message: 'Access denied' });
    // }

    // Resolve SCORM path
    if (!relPath || relPath === 'index.html') {
      try {
        const u = new URL(resource.url);
        let keyFromUrl = decodeURIComponent(u.pathname.replace(/^\/+/, ''));
        const prefix = `scorm/${resourceId}/`;
        if (keyFromUrl.startsWith(prefix)) relPath = keyFromUrl.substring(prefix.length);
      } catch {}
      if (!relPath) relPath = 'index.html';
    }

    if (relPath.endsWith('/')) relPath = `${relPath}index.html`;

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
