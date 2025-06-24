// src/controllers/group/adminController.js

const adminDAO = require('../../dao/group_feature/admin.dao');
const { successResponse, errorResponse } = require('../../utils/apiResponse');
const messages = require('../../utils/messages');

exports.getAllGroupAdmins = async (req, res) => {
  try {
    const admins = await adminDAO.getAllGroupAdmins();
    return successResponse(res, admins, 200, messages.ADMIN_FETCHED); // ✅ fixed order
  } catch (error) {
    console.error("❌ Error fetching admins:", error);
    return errorResponse(res, 500, messages.FAILED_TO_FETCH_ADMINS); // ✅ fixed order
  }
};
