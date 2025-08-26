const groupDao = require('../../dao/group/group_Dao.js');

exports.createGroup = async (req, res) => {
  const { name, description } = req.body;
  const userId = req.user.id;
  const group = await groupDao.createGroup({ name, description, createdBy: userId });
  res.status(201).json(group);
};

exports.getGroups = async (_req, res) => {
  const groups = await groupDao.getGroups();
  res.json(groups);
};

exports.joinGroup = async (req, res) => {
  const groupId = req.params.groupId;
  const userId = req.user.id;
  const member = await groupDao.joinGroup(groupId, userId);
  res.json(member);
};

exports.createPost = async (req, res) => {
  const { groupId } = req.params;
  const { type, title, content, media_url } = req.body;
  const userId = req.user.id;
  const post = await groupDao.createPost({ groupId, userId, type, title, content, media_url });
  res.status(201).json(post);
};

exports.getPosts = async (req, res) => {
  const { groupId } = req.params;
  const posts = await groupDao.getPosts(groupId);
  res.json(posts);
};
// Add these functions
exports.createComment = async (req, res) => {
    const { postId } = req.params;
    const { content } = req.body;
    const userId = req.user.id;
    const comment = await groupDao.createComment({ postId, userId, content });
    res.status(201).json(comment);
  };
  
  exports.likePost = async (req, res) => {
    const { postId } = req.params;
    const userId = req.user.id;
    const like = await groupDao.likePost({ postId, userId });
    res.status(201).json(like);
  };
  exports.sendMessage = async (req, res) => {
    const { groupId } = req.params;
    const { content, type, mime_type } = req.body;
    const senderId = req.user.id;
    const message = await groupDao.sendMessage({ groupId, senderId, content, type, mime_type });
    res.status(201).json(message);
  };
  
  exports.getMessages = async (req, res) => {
    const { groupId } = req.params;
    const messages = await groupDao.getMessages(groupId);
    res.json(messages);
  };
  exports.getGroupMembers = async (req, res) => {
    const { groupId } = req.params;
    const members = await groupDao.getGroupMembers(groupId);
    res.json(members);
  };