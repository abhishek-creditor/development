const likeDao = require('../../dao/group_feature/like.dao'); // ✅ fixed import
const { successResponse, errorResponse } = require('../../utils/apiResponse');
const messages = require('../../utils/messages');

exports.addLike = async (req, res) => {
  try {
    const { post_id, user_id } = req.body;

    if (!post_id || !user_id) {
      return errorResponse(res, 400, messages.MISSING_FIELDS); // ✅ Fixed order
    }

    const like = await likeDao.addLike({ post_id, user_id });
    return successResponse(res, like, 201, messages.LIKE_ADDED); // ✅ Fixed order
  } catch (error) {
    if (error.code === 'P2002') {
      return errorResponse(res, 400, messages.ALREADY_LIKED); // ✅ Fixed order
    }
    console.error('Add like error:', error);
    return errorResponse(res, 500, messages.SERVER_ERROR); // ✅ Fixed order
  }
};

exports.removeLike = async (req, res) => {
  try {
    const { post_id, user_id } = req.body;

    if (!post_id || !user_id) {
      return errorResponse(res, 400, messages.MISSING_FIELDS); // ✅ Fixed order
    }

    await likeDao.removeLike({ post_id, user_id });
    return successResponse(res, {}, 200, messages.LIKE_REMOVED); // ✅ Fixed order
  } catch (error) {
    console.error('❌ Remove like error:', error);
    return errorResponse(res, 500, messages.SERVER_ERROR); // ✅ Fixed order
  }
};
