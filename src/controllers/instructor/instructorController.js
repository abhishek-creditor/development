const { successResponse, errorResponse } = require('../../utils/apiResponse');
const messages = require('../../utils/messages');
const { findUserData } = require('../../dao/instructor/instructorDao');

const getUserAllData = async(req, res)=>{
    try {
    const userId = req.body.userId;
    const user = await findUserData(userId);

    if (!user) {
      return errorResponse(req, res, 404, messages.USER_NOT_FOUND);
    }

    return successResponse(req, res, user, 200, messages.PROFILE_FETCH);
  } catch (error) {
    return errorResponse(req, res, 500, `Error fetching user profile: ${error.message}`);
  }
};

module.exports = {
    getUserAllData,
};