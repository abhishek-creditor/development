const commentDAO = require('../../dao/group_feature/comment.dao');
const { successResponse, errorResponse } = require('../../utils/apiResponse');
const messages = require('../../utils/messages');

exports.createComment = async (req, res) => {
  try {
    const { post_id, user_id, content } = req.body;

    if (!post_id || !user_id || !content) {
      return errorResponse(res, 400, messages.MISSING_FIELDS); // 🟢 param order: res, statusCode, message
    }

    const comment = await commentDAO.createComment({ post_id, user_id, content });
    return successResponse(res, comment, 201, messages.COMMENT_ADDED); // 🟢 param order: res, data, statusCode, message
  } catch (error) {
    console.error('Create comment error:', error);
    return errorResponse(res, 500, messages.SERVER_ERROR);
  }
};

exports.getCommentsByPost = async (req, res) => {
  try {
    const { post_id } = req.params;

    if (!post_id) {
      return errorResponse(res, 400, messages.MISSING_FIELDS);
    }

    const comments = await commentDAO.getCommentsByPost(post_id);
    return successResponse(res, comments, 200, messages.COMMENT_FETCHED);
  } catch (error) {
    console.error('Fetch comments error:', error);
    return errorResponse(res, 500, messages.SERVER_ERROR);
  }
};

exports.deleteComment = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return errorResponse(res, 400, messages.MISSING_FIELDS);
    }

    await commentDAO.deleteComment(id);
    return successResponse(res, {}, 200, messages.COMMENT_DELETED);
  } catch (error) {
    console.error('Delete comment error:', error);
    return errorResponse(res, 500, messages.SERVER_ERROR);
  }
};
