const postDAO = require('../../dao/group_feature/post.dao');
const { successResponse, errorResponse } = require('../../utils/apiResponse');
const messages = require('../../utils/messages');

exports.createPost = async (req, res) => {
  try {
    const { group_id, user_id, title, content, type, media_url, is_pinned } = req.body;

    if (!group_id || !user_id || !content) {
      return errorResponse(req, res, 400, messages.MISSING_FIELDS);
    }

    const post = await postDAO.createPost({
      group_id,
      user_id,
      title,
      content,
      type: type || 'POST',
      media_url,
      is_pinned
    });

    return successResponse(req, res, post, 201, messages.POST_CREATED);
  } catch (error) {
    console.error('Create post error:', error);
    return errorResponse(req, res, 500, messages.SERVER_ERROR);
  }
};

exports.getGroupPosts = async (req, res) => {
  try {
    const { group_id } = req.params;

    if (!group_id) {
      return errorResponse(req, res, 400, messages.MISSING_FIELDS);
    }

    const posts = await postDAO.getGroupPosts(group_id);
    return successResponse(req, res, posts, 200, messages.POST_FETCHED);
  } catch (error) {
    console.error('Fetch posts error:', error);
    return errorResponse(req, res, 500, messages.SERVER_ERROR);
  }
};

exports.getAnnouncementsByGroup = async (req, res) => {
  try {
    const { group_id } = req.params;

    if (!group_id) {
      return errorResponse(req, res, 400, messages.MISSING_FIELDS);
    }

    const announcements = await postDAO.getGroupAnnouncements(group_id);
    return successResponse(req, res, announcements, 200, messages.POST_FETCHED);
  } catch (error) {
    console.error('Fetch announcements error:', error);
    return errorResponse(req, res, 500, messages.SERVER_ERROR);
  }
};

exports.deletePost = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return errorResponse(req, res, 400, messages.MISSING_FIELDS);
    }

    await postDAO.deletePost(id);
    return successResponse(req, res, {}, 200, messages.POST_DELETED);
  } catch (error) {
    console.error('Delete post error:', error);
    return errorResponse(req, res, 500, messages.SERVER_ERROR);
  }
};
