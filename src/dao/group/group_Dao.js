const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.createGroup = async ({ name, description, createdBy }) => {
  return prisma.groups.create({
    data: {
      name,
      description,
      created_by: createdBy,
      members: {
        create: {
          user_id: createdBy,
          role: 'ADMIN'
        }
      }
    }
  });
};

exports.getGroups = async () => {
  return prisma.groups.findMany();
};

exports.joinGroup = async (groupId, userId) => {
  return prisma.group_member.create({
    data: {
      group_id: groupId,
      user_id: userId,
      role: 'LEARNER'
    }
  });
};
exports.createPost = async ({ groupId, userId, type, title, content, media_url }) => {
  return prisma.group_post.create({
    data: {
      group_id: groupId,
      user_id: userId,
      type,
      title,
      content,
      media_url
    }
  });
};

exports.getPosts = async (groupId) => {
  return prisma.group_post.findMany({
    where: { group_id: groupId },
    include: { comments: true, likes: true }
  });
};
exports.createComment = async ({ postId, userId, content }) => {
    return prisma.comment.create({
      data: {
        post_id: postId,
        user_id: userId,
        content
      }
    });
  };
  
  exports.likePost = async ({ postId, userId }) => {
    return prisma.like.create({
      data: {
        post_id: postId,
        user_id: userId
      }
    });
  };
  exports.sendMessage = async ({ groupId, senderId, content, type, mime_type }) => {
    return prisma.group_message.create({
      data: {
        group_id: groupId,
        sender_id: senderId,
        content,
        type,
        mime_type
      }
    });
  };
  
  exports.getMessages = async (groupId) => {
    return prisma.group_message.findMany({
      where: { group_id: groupId }
    });
  };
  exports.getGroupMembers = async (groupId) => {
    return prisma.group_member.findMany({
      where: { group_id: groupId },
      include: { user: true } // This assumes your relation is named 'user'
    });
  };