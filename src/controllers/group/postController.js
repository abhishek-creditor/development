const postDAO = require('../../dao/group_feature/post.dao');
const { successResponse, errorResponse } = require('../../utils/apiResponse');
const messages = require('../../utils/messages');


exports.createPost = async (req, res) => {
  try {
    const user_id = req.user.id; 
    const { group_id, title, content, type } = req.body;

    if (!group_id || !title || !content) {
      return errorResponse(res, 400, messages.MISSING_FIELDS);
    }

    const post = await postDAO.createPost({
      group_id,
      title,
      content,
      type: type || 'POST',
      user_id
    });

    return successResponse(res, post, 201, 'Post created successfully');
  } catch (error) {
    console.error("❌ Error creating post:", error.message);
    return errorResponse(res, 500, error.message);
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

// ✅ Delete Post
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
