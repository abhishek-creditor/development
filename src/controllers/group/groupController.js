const groupDao = require("../../dao/Group/groupDao");
const { successResponse, errorResponse } = require('../../utils/apiResponse');
const {
  s3,
   generateProfilePictureFileName,
} = require("../../utils/s3Utils");

// GROUP
exports.createGroup = async (req, res) => {
  try {
    const { name, description } = req.body

    if (!name) {
      return errorResponse(req, res, 400, "Group name is required");
    }

    const group = await prisma.groups.create({
      data: {
        name,
        description,
        created_by: req.user.id,
      },
    });

    return successResponse(req, res, group, 201, "Group created successfully");
  } catch (err) {
    console.error("CreateGroup Error:", err);
    return errorResponse(req, res, 500, "Failed to create group");
  }
};

// GET ALL GROUPS
exports.getGroups = async (req, res) => {
  try {
    const groups = await groupDao.getGroups();
    return successResponse(req, res, groups, 200, "Groups fetched successfully");
  } catch (err) {
    return errorResponse(req, res, 500, err.message);
  }
};

// GET GROUP BY ID
exports.getGroupById = async (req, res) => {
  try {
    const { id } = req.params;
    const group = await groupDao.getGroupById(id);

    if (!group) {
      return errorResponse(req, res, 404, "Group not found");
    }

    return successResponse(req, res, group, 200, "Group fetched successfully");
  } catch (err) {
    return errorResponse(req, res, 500, err.message);
  }
};

// CREATE POST
exports.createPost = async (req, res) => {
  try {
    console.log("REQ BODY:", req.body);
    console.log("REQ USER:", req.user);
    const { content, type, title, group_id, is_pinned } = req.body;

    let mediaUrl = null;
    if (req.file) {
      // Store under: post-media/<group>/<user>/<file>
      const key = generateProfilePictureFileName(
        req.user.id,
        group_id,
        req.file.originalname,
        req.file.mimetype
      );

      const Bucket = process.env.S3_PROFILE_BUCKET_NAME || process.env.S3_BUCKET_NAME;
      const params = {
        Bucket,
        Key: key,
        Body: req.file.buffer,
        ContentType: req.file.mimetype,
      };

      const result = await s3.upload(params).promise();
      mediaUrl = result.Location; // region-correct URL
    }

    const post = await prisma.group_post.create({
      data: {
        group_id: group_id,
        user_id: req.user.id,
        type: type || "POST",
        title: title === "null" ? null : title,
        content: content,
        media_url: mediaUrl,
        is_pinned: is_pinned === "true",
      },
    });

    return successResponse(req, res, post, 201, "Post created successfully");
  } catch (err) {
    console.error("CreatePost Error:", err);
    return errorResponse(req, res, 500, "Failed to create post");
  }
};

// GET POSTS
exports.getPosts = async (req, res) => {
  try {
    const posts = await groupDao.getPosts(req.params.groupId);
    return successResponse(req, res, posts, 200, "Posts fetched successfully");
  } catch (err) {
    return errorResponse(req, res, 500, err.message);
  }
};

// ADD COMMENT
exports.addComment = async (req, res) => {
  try {
    const comment = await groupDao.addComment({
      postId: req.params.postId,
      userId: req.user.id,
      content: req.body.content,
    });
    return successResponse(req, res, comment, 201, "Comment added");
  } catch (err) {
    return errorResponse(req, res, 500, err.message);
  }
};

// ADD LIKE
exports.addLike = async (req, res) => {
  try {
    const like = await groupDao.addLike({
      post_id: req.params.postId,
      user_id: req.user.id,
    });

    return successResponse(req, res, like, 201, "Like added");
  } catch (err) {
    return errorResponse(req, res, 500, err.message);
  }
};