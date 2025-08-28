const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// GROUP
exports.createGroup = (data) => prisma.group.create({ data });
exports.getGroups = () => prisma.groups.findMany({ include: { members: true } });
exports.getGroupById = async (id) => {
  return await prisma.groups.findUnique({
    where: { id: id },  
    include: {
      members: true,
      post: true,        
      messages: true
    },
  });
}
exports.addMember = (data) => prisma.group_member.create({ data });

// POSTS
exports.createPost = (data) =>
  prisma.group_post.create({
    data: {
      group_id: data.group_id,   // ✅ must match model field
      user_id: data.user_id,     // ✅ must match model field
      type: data.type || "POST", // default to POST
      title: data.title || null,
      content: data.content,
      media_url: data.media_url || null,
      is_pinned: data.is_pinned || false,
    },
  });
exports.getPosts = (groupId) =>
  prisma.group_post.findMany({
    where: {
      group_id: groupId,   // ✅ use correct column name
    },
    include: {
      comments: true,
      likes: true,
      user: {
        select: {
          id: true,
          first_name: true,
          last_name: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",   // ✅ latest first
    },
  });

// COMMENTS & LIKES
exports.addComment = (data) => {
  return prisma.comment.create({
    data: {
      post_id: data.postId,
      user_id: data.userId,
      content: data.content, // <-- String ki jagah actual value
    },
  });
};
exports.addLike = (data) => {
  return prisma.like.create({
    data,
  });
};

// MESSAGES
exports.createMessage = (data) => prisma.group_message.create({ data });
