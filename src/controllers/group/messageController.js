const messageDAO = require('../../dao/group_feature/message.dao');
const { successResponse, errorResponse } = require('../../utils/apiResponse');
const messages = require('../../utils/messages');

exports.sendMessage = async (req, res) => {
  try {
    const { group_id, sender_id, content, type } = req.body;

    if (!group_id || !sender_id || (!content && !req.file)) {
      return errorResponse(req, res, 400, messages.MISSING_FIELDS);
    }

    let finalContent = content;
    let mime_type = null;

    // ✅ Use Cloudinary URL provided by multer-storage-cloudinary
    if (req.file && req.file.path) {
      finalContent = req.file.path; // already uploaded to Cloudinary
      mime_type = req.file.mimetype;
    }

    const message = await messageDAO.sendMessage({
      group_id,
      sender_id,
      content: finalContent,
      type: type || 'TEXT',
      mime_type,
    });

    return successResponse(req, res, message, 201, messages.MESSAGE_SENT);
  } catch (error) {
    console.error('Send message error:', error);
    return errorResponse(req, res, 500, messages.SERVER_ERROR);
  }
};

exports.getMessagesByGroup = async (req, res) => {
  try {
    const { group_id } = req.params;

    if (!group_id) {
      return errorResponse(req, res, 400, messages.MISSING_FIELDS);
    }

    const messagesList = await messageDAO.getMessagesByGroup(group_id);

    return successResponse(req, res, messagesList, 200, messages.MESSAGE_FETCHED);
  } catch (error) {
    console.error('Fetch group messages error:', error);
    return errorResponse(req, res, 500, messages.SERVER_ERROR);
  }
};
