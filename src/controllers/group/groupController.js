const groupDao = require('../../dao/group_feature/group.dao');
const { successResponse, errorResponse } = require('../../utils/apiResponse');


exports.createGroup = async (req, res) => {
  try {
    const { name, description } = req.body;
    const created_by = req.user.id; 

    if (!name) {
      return errorResponse(res, 400, 'Missing required fields');
    }

    const group = await groupDao.createGroup({ name, description, created_by });

    return successResponse(res, group, 201, 'Group created successfully');
  } catch (err) {
    console.error('❌ Create group error:', err);
    return errorResponse(res, 500, err.message);
  }
};

exports.getAllGroups = async (req, res) => {
  try {
    const groups = await groupDao.getAllGroups();
    successResponse(res, groups, 200, 'Groups fetched successfully');
  } catch (err) {
    errorResponse(res, 500, err.message);
  }
};


exports.getGroupById = async (req, res) => {
  try {
    const group = await groupDao.getGroupById(req.params.id);
    successResponse(res, group, 200, 'Group fetched successfully');
  } catch (err) {
    errorResponse(res, 500, err.message);
  }
};

exports.deleteGroup = async (req, res) => {
  try {
    await groupDao.deleteGroup(req.params.id);
    successResponse(res, {}, 200, 'Group deleted successfully');
  } catch (err) {
    errorResponse(res, 500, err.message);
  }
};
