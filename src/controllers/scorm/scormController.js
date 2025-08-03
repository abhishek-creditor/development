const { createResource, updateResourceUrl, deleteResource, isScormExists } = require('../../dao/scorm/scormDao');
const { extractScormToS3, getLaunchFileFromFileList, deleteScormFromS3 } = require('../../utils/scorm');
const { successResponse, errorResponse } = require('../../utils/apiResponse');
const messages = require('../../utils/messages');

// CREATE SCORM (UPLOAD TO S3)
async function createResourceController(req, res) {
    try {
        console.log('1. Starting SCORM upload process...');
        const file = req.file;
        const { module_id, uploaded_by, description } = req.body;
        console.log('2. File received:', file);

        if (!file || !['application/zip', 'application/x-zip-compressed'].includes(file.mimetype)) {
            return errorResponse(req, res, 400, messages.INVALID_FILE);
        }

console.log('3. Checking if SCORM already exists...');
        const exists = await isScormExists(module_id);
        if (exists) {
            return errorResponse(req, res, 400, messages.SCORM_ALREADY_EXITS);
        }

        console.log('4. Creating resource in database...');
        const resource = await createResource({
            module_id,
            uploaded_by,
            description,
            file_size: file.size,
        });

        if (!resource?.id) {
            return errorResponse(req, res, 500, messages.FAILED_TO_CREATE);
        }
        console.log('5. Extracting SCORM to S3...');
        const fileList = await extractScormToS3(file, resource.id);
        console.log('6. Getting launch file from file list...');
        const launchKey = await getLaunchFileFromFileList(resource.id, fileList);

        console.log('7. Getting launch URL...');
        const launchUrl = `https://${process.env.S3_BUCKET_NAME}.s3.${process.env.AWS_REGION}.amazonaws.com/${launchKey}`;
        console.log('8. Updating resource URL in database...');
        const updated = await updateResourceUrl({ id: resource.id, url: launchUrl });
        console.log('9. SCORM upload process completed successfully...');
        return successResponse(req, res, updated, 201, messages.SCORM_UPDATED_SUCCESSFULLY);
    } catch (err) {
        console.error('SCORM upload error:', err.message);
        return errorResponse(req, res, 500, `Error uploading SCORM package: ${err.message}`);
    }
}

// DELETE SCORM FROM S3 & DB
async function deleteScorm(req, res) {
    try {
        const { id } = req.params;

        await deleteScormFromS3(id);
        await deleteResource(id);

        return successResponse(req, res, {}, 200, messages.SCORM_DELETED_SUCCESSFULLY);
    } catch (err) {
        console.error('SCORM delete error:', err.message);
        return errorResponse(req, res, 500, messages.FAILED_TO_DELETE_SCORM);
    }
}

module.exports = {
    createResourceController,
    deleteScorm,
};
