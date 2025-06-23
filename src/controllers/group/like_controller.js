const likeDAO = require('../../dao/group_feature/like.dao');
const { successResponse, errorResponse } = require('../../utils/apiResponse');
const messages = require('../../utils/messages');

exports.addLike = async (req, res) => {
  try {
    const { post_id, user_id } = req.body;

    if (!post_id || !user_id) {
      return errorResponse(req, res, 400, messages.MISSING_FIELDS);
    }

    const like = await likeDAO.addLike({ post_id, user_id });
    return successResponse(req, res, like, 201, messages.LIKE_ADDED);
  } catch (error) {
    if (error.code === 'P2002') {
      return errorResponse(req, res, 400, messages.ALREADY_LIKED);
    }
    console.error('Add like error:', error);
    return errorResponse(req, res, 500, messages.SERVER_ERROR);
  }
};

exports.removeLike = async (req, res) => {
  try {
    const { post_id, user_id } = req.body;

    if (!post_id || !user_id) {
      return errorResponse(req, res, 400, messages.MISSING_FIELDS);
    }

    await likeDAO.removeLike({ post_id, user_id });
    return successResponse(req, res, {}, 200, messages.LIKE_REMOVED);
  } catch (error) {
    console.error('Remove like error:', error);
    return errorResponse(req, res, 500, messages.SERVER_ERROR);
  }
};
