const memberDao = require('../../dao/group_feature/member.dao');
const { successResponse, errorResponse } = require('../../utils/apiResponse');

exports.addMember = async (req, res) => {
  try {
    const { user_id, group_id, role } = req.body;
    const member = await memberDao.addMember({ user_id, group_id, role });
    successResponse(res, member, 'Member added successfully');
  } catch (err) {
    errorResponse(res, 400, err.message);
  }
};

exports.removeMember = async (req, res) => {
  try {
    const { user_id, group_id } = req.body;
    await memberDao.removeMember({ user_id, group_id });
    successResponse(res, {}, 'Member removed successfully');
  } catch (err) {
    errorResponse(res, err.message);
  }
};

exports.getMembersByGroup = async (req, res) => {
  try {
    const group_id = req.params.group_id;
    const members = await memberDao.getMembersByGroup(group_id);
    successResponse(res, members, 'Group members fetched successfully');
  } catch (err) {
    errorResponse(res, err.message);
  }
};
