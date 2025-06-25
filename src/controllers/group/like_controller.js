const likeDao = require('../../dao/group_feature/like.dao');
const { successResponse, errorResponse } = require('../../utils/apiResponse');
const messages = require('../../utils/messages');


exports.addLike = async (req, res) => {
  try {
    const { post_id } = req.body;
    const user_id = req.user.id; 

    if (!post_id) {
      return errorResponse(res, 400, messages.MISSING_FIELDS);
    }

    const like = await likeDao.addLike({ post_id, user_id });
    return successResponse(res, like, 201, messages.LIKE_ADDED);
  } catch (error) {
    if (error.code === 'P2002') {
      return errorResponse(res, 400, messages.ALREADY_LIKED);
    }
    console.error('Add like error:', error);
    return errorResponse(res, 500, messages.SERVER_ERROR);
  }
};


exports.removeLike = async (req, res) => {
  try {
    const { post_id } = req.body;
    const user_id = req.user.id; 

    if (!post_id) {
      return errorResponse(res, 400, messages.MISSING_FIELDS);
    }

    await likeDao.removeLike({ post_id, user_id });
    return successResponse(res, {}, 200, messages.LIKE_REMOVED);
  } catch (error) {
    console.error('❌ Remove like error:', error);
    return errorResponse(res, 500, messages.SERVER_ERROR);
  }
};
