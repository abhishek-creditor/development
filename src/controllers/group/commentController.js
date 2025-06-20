const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.createComment = async (req, res) => {
  const { post_id, user_id, content } = req.body;
  try {
    const comment = await prisma.comment.create({
      data: { post_id, user_id, content },
    });
    res.json(comment);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getPostComments = async (req, res) => {
  const { postId } = req.params;
  try {
    const comments = await prisma.comment.findMany({
      where: { post_id: postId },
      include: { user: true },
      orderBy: { createdAt: 'asc' },
    });
    res.json(comments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
