const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const { v4: uuidv4 } = require('uuid');

exports.addLike = async ({ post_id, user_id }) => {
  return await prisma.like.create({
    data: {
      id: uuidv4(),
      post_id,
      user_id
    }
  });
};

exports.removeLike = async ({ post_id, user_id }) => {
  return await prisma.like.delete({
    where: {
      post_id_user_id: {
        post_id,
        user_id,
      },
    },
  });
};
