const resourceDao = require('../../dao/group_feature/resource.dao');
const { successResponse, errorResponse } = require('../../utils/apiResponse');

exports.uploadResource = async (req, res) => {
  try {
    const { group_id, resource_type, description, is_preview, duration } = req.body;
    const file = req.file;

    if (!file) return errorResponse(res, 400, 'No file uploaded');

    const resource = await resourceDao.createResource({
      group_id,
      uploaded_by: req.user.id,
      resource_type,
      url: file.path,
      file_size: file.size,
      description,
      is_preview: is_preview === 'true',
      duration: duration ? parseInt(duration) : null,
    });

    return successResponse(res, resource, 201, 'Resource uploaded successfully');
  } catch (error) {
    console.error(error);
    return errorResponse(res, 500, 'Failed to upload resource');
  }
};

exports.getResourcesByGroup = async (req, res) => {
  try {
    const group_id = req.params.group_id;
    const resources = await resourceDao.getGroupResources(group_id);
    return successResponse(res, resources);
  } catch (error) {
    console.error(error);
    return errorResponse(res, 500, 'Failed to fetch resources');
  }
};

exports.deleteResource = async (req, res) => {
  try {
    const { id } = req.params;
    await resourceDao.deleteResource(id);
    return successResponse(res, {}, 200, 'Resource deleted');
  } catch (error) {
    console.error(error);
    return errorResponse(res, 500, 'Failed to delete resource');
  }
};
