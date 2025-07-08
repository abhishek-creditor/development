const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const { v4: uuidv4 } = require('uuid');

exports.createPost = async ({ group_id, user_id, title, content, type, media_url, is_pinned }) => {
  return await prisma.group_post.create({
    data: {
      id: uuidv4(),
      group_id,
      user_id,
      title,
      content,
      type,
      media_url,
      is_pinned,
    },
  });
};

exports.getGroupPosts = async (group_id) => {
  return await prisma.group_post.findMany({
    where: { group_id },
    include: {
      user: true,        // ✅ Correct relation
      comments: true,    // ✅ Correct plural
      likes: true        // ✅ Correct plural
    },
    orderBy: {
      createdAt: 'desc'
    }
  });
};

exports.getGroupAnnouncements = async (group_id) => {
  return await prisma.group_post.findMany({
    where: {
      group_id,
      type: 'ANNOUNCEMENT'
    },
    include: {
      user: true,       // ✅
      comments: true,   // ✅
      likes: true       // ✅
    },
    orderBy: {
      createdAt: 'desc'
    }
  });
};

exports.deletePost = async (id) => {
  return await prisma.group_post.delete({
    where: { id }
  });
};
