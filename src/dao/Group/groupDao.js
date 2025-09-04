const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// GROUP
exports.createGroup = (data) => prisma.groups.create({ data });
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

// COURSE GROUPS - NEW FUNCTIONALITY
exports.createCourseGroup = (data) => prisma.groups.create({ 
  data: {
    ...data,
    group_type: 'COURSE'
  }
});

exports.getCourseGroups = (courseId) => prisma.groups.findMany({
  where: { 
    course_id: courseId,
    group_type: 'COURSE'
  },
  include: { 
    members: true,
    course: {
      select: {
        id: true,
        title: true,
        thumbnail: true
      }
    }
  }
});

exports.getGroupsByType = (type) => prisma.groups.findMany({
  where: { group_type: type },
  include: { 
    members: true,
    course: type === 'COURSE' ? {
      select: {
        id: true,
        title: true,
        thumbnail: true
      }
    } : false
  }
});

exports.getUserCourseGroups = (userId, courseId) => prisma.groups.findMany({
  where: { 
    course_id: courseId,
    group_type: 'COURSE',
    members: {
      some: {
        user_id: userId
      }
    }
  },
  include: { 
    members: true,
    course: {
      select: {
        id: true,
        title: true,
        thumbnail: true
      }
    }
  }
});

// GROUP MEMBERS
exports.getGroupMembers = (groupId) => prisma.group_member.findMany({
  where: { group_id: groupId },
  include: {
    user: {
      select: {
        id: true,
        first_name: true,
        last_name: true,
        email: true,
        image: true,
        created_at: true
      }
    }
  },
  orderBy: { joined_at: 'asc' }
});

// GROUP MESSAGES
exports.createGroupMessage = (data) => prisma.group_message.create({ data });
exports.getGroupMessages = (groupId, skip, take) => prisma.group_message.findMany({
  where: { group_id: groupId },
  include: {
    sender: {
      select: {
        id: true,
        first_name: true,
        last_name: true,
        image: true
      }
    }
  },
  orderBy: { timeStamp: 'desc' },
  skip,
  take
});
exports.countGroupMessages = (groupId) => prisma.group_message.count({
  where: { group_id: groupId }
});
exports.deleteGroupMessage = (messageId) => prisma.group_message.delete({
  where: { id: messageId }
});

// POSTS
exports.createPost = (data) =>
  prisma.group_post.create({
    data: {
      group_id: data.group_id,
      user_id: data.user_id,
      type: data.type || "POST",
      title: data.title || null,
      content: data.content,
      media_url: data.media_url || null,
      is_pinned: data.is_pinned || false,
    },
  });
exports.getPosts = (groupId) =>
  prisma.group_post.findMany({
    where: {
      group_id: groupId,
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
      createdAt: "desc",
    },
  });

// COMMENTS & LIKES
exports.addComment = (data) => {
  return prisma.comment.create({
    data: {
      post_id: data.postId,
      user_id: data.userId,
      content: data.content,
    },
  });
};
exports.addLike = (data) => {
  return prisma.like.create({
    data,
  });
};
exports.deleteGroup = (groupId) => prisma.groups.delete({
  where: { id: groupId }
});

// Get all admins of a group
exports.getGroupAdmins = async (groupId) => {
  return await prisma.group_member.findMany({
    where: {
      group_id: groupId,
      role: "ADMIN"
    },
    include: {
      user: true // optional: fetch user details
    }
  });
};

// UPDATE GROUP
exports.updateGroup = (groupId, data) => prisma.groups.update({
  where: { id: groupId },
  data
});

// UPDATE POST
exports.updatePost = (postId, data) => prisma.group_post.update({
  where: { id: postId },
  data
});

// DELETE POST
exports.deletePost = (postId) => prisma.group_post.delete({
  where: { id: postId }
});

// UPDATE COMMENT
exports.updateComment = (commentId, data) => prisma.comment.update({
  where: { id: commentId },
  data
});

// DELETE COMMENT
exports.deleteComment = (commentId) => prisma.comment.delete({
  where: { id: commentId }
});

// REMOVE LIKE
exports.removeLike = (postId, userId) => prisma.like.delete({
  where: {
    post_id_user_id: {
      post_id: postId,
      user_id: userId
    }
  }
});

// REMOVE MEMBER
exports.removeMember = (groupId, userId) => prisma.group_member.delete({
  where: {
    user_id_group_id: {
      user_id: userId,
      group_id: groupId
    }
  }
});

// LEAVE GROUP (same as removeMember but different context)
exports.leaveGroup = (groupId, userId) => prisma.group_member.delete({
  where: {
    user_id_group_id: {
      user_id: userId,
      group_id: groupId
    }
  }
});
// ... existing code ...

// CHECK IF USER IS MEMBER
exports.isUserMember = async (groupId, userId) => {
  const member = await prisma.group_member.findFirst({
    where: {
      group_id: groupId,
      user_id: userId
    }
  });
  return !!member;
};

// CHECK IF USER IS ADMIN
exports.isUserAdmin = async (groupId, userId) => {
  const member = await prisma.group_member.findFirst({
    where: {
      group_id: groupId,
      user_id: userId,
      role: 'ADMIN'
    }
  });
  return !!member;
};

// ANNOUNCEMENTS
exports.createAnnouncement = (data) => prisma.group_post.create({
  data: {
    group_id: data.group_id,
    user_id: data.user_id,
    type: "ANNOUNCEMENT",
    title: data.title,
    content: data.content,
    media_url: data.media_url || null,
    is_pinned: data.is_pinned || false,
  },
});

exports.getAnnouncements = (groupId) => prisma.group_post.findMany({
  where: {
    group_id: groupId,
    type: "ANNOUNCEMENT"
  },
  include: {
    user: {
      select: {
        id: true,
        first_name: true,
        last_name: true,
        image: true
      }
    }
  },
  orderBy: {
    createdAt: "desc"
  }
});

exports.getAnnouncementById = (announcementId) => prisma.group_post.findUnique({
  where: { id: announcementId },
  include: {
    user: {
      select: {
        id: true,
        first_name: true,
        last_name: true,
        image: true
      }
    },
    group: {
      select: {
        id: true,
        name: true
      }
    }
  }
});

exports.updateAnnouncement = (announcementId, data) => prisma.group_post.update({
  where: { id: announcementId },
  data,
  include: {
    user: {
      select: {
        id: true,
        first_name: true,
        last_name: true,
        image: true
      }
    },
    group: {
      select: {
        id: true,
        name: true
      }
    }
  }
});

exports.deleteAnnouncement = (announcementId) => prisma.group_post.delete({
  where: { id: announcementId }
});