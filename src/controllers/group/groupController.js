const groupDao = require('../../dao/group_feature/group.dao');
const { successResponse, errorResponse } = require('../../utils/apiResponse');
exports.createGroup = async (req, res) => {
  try {
    const { name, description, created_by } = req.body;

    if (!name || !created_by) {
      return errorResponse(res, 400, 'Missing required fields');
    }

    const group = await groupDao.createGroup({ name, description, created_by });

    // ✅ Correct order: res, data, statusCode, message
    return successResponse(res, group, 201, 'Group created successfully');

  } catch (err) {
    console.error('Create group error:', err);
    return errorResponse(res, 500, err.message);
  }
};


exports.getAllGroups = async (req, res) => {
  try {
    const groups = await groupDao.getAllGroups();
    successResponse(res, groups, 'Groups fetched successfully');
  } catch (err) {
    errorResponse(res, err.message);
  }
};

exports.getGroupById = async (req, res) => {
  try {
    const group = await groupDao.getGroupById(req.params.id);
    successResponse(res, group, 'Group fetched successfully');
  } catch (err) {
    errorResponse(res, err.message);
  }
};

exports.deleteGroup = async (req, res) => {
  try {
    await groupDao.deleteGroup(req.params.id);
    successResponse(res, {}, 'Group deleted successfully');
  } catch (err) {
    errorResponse(res, err.message);
  }
};
