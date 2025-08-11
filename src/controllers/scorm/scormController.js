const { createResource, updateResourceUrl, deleteResource, isScormExists } = require('../../dao/scorm/scormDao');
const { extractScormToS3, getLaunchFileFromFileList, deleteScormFromS3 } = require('../../utils/scorm');
const { successResponse, errorResponse } = require('../../utils/apiResponse');
const messages = require('../../utils/messages');

// CREATE SCORM (UPLOAD TO S3)
async function createResourceController(req, res) {
    try {
        const file = req.file;
        const { module_id, uploaded_by, description } = req.body;

        if (!file || !['application/zip', 'application/x-zip-compressed'].includes(file.mimetype)) {
            return errorResponse(req, res, 400, messages.INVALID_FILE);
        }
        const exists = await isScormExists(module_id);
        if (exists) {
            return errorResponse(req, res, 400, messages.SCORM_ALREADY_EXITS);
        }
        const resource = await createResource({
            module_id,
            uploaded_by,
            description,
            file_size: file.size,
        });

        if (!resource?.id) {
            return errorResponse(req, res, 500, messages.FAILED_TO_CREATE);
        }
       
        const fileList = await extractScormToS3(file, resource.id);
       
        const launchKey = await getLaunchFileFromFileList(resource.id, fileList);

        
        const launchUrl = `https://${process.env.S3_BUCKET_NAME}.s3.${process.env.AWS_REGION}.amazonaws.com/${launchKey}`;
      
        const updated = await updateResourceUrl({ id: resource.id, url: launchUrl });
        
        return successResponse(req, res, updated, 201, messages.SCORM_UPDATED_SUCCESSFULLY);
    } catch (err) {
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
