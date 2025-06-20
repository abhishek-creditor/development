const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.createPost = async (req, res) => {
  const { group_id, user_id, content, media_url } = req.body;
  try {
    const post = await prisma.groupPost.create({
      data: { group_id, user_id, content, media_url },
    });
    res.json(post);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getGroupPosts = async (req, res) => {
  const { groupId } = req.params;
  try {
    const posts = await prisma.groupPost.findMany({
      where: { group_id: groupId },
      include: {
        user: true,
        comments: true,
        likes: true,
      },
      orderBy: { createdAt: 'desc' },
    });
    res.json(posts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
exports.deletePost = async (req, res) => {
  const { postId } = req.params;
  try {
    await prisma.groupPost.delete({ where: { id: postId } });
    res.json({ message: 'Post deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
