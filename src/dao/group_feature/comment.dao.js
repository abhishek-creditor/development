const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const { v4: uuidv4 } = require('uuid');

exports.createComment = async ({ post_id, user_id, content }) => {
  return await prisma.comment.create({
    data: {
      id: uuidv4(),
      post_id,
      user_id,
      content
    }
  });
};

exports.getCommentsByPost = async (post_id) => {
  return await prisma.comment.findMany({
    where: { post_id },
    include: {
      users: true
    },
    orderBy: {
      createdAt: 'desc'
    }
  });
};

exports.deleteComment = async (id) => {
  return await prisma.comment.delete({
    where: { id }
  });
};
