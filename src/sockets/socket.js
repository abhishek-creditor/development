const jwt = require('jsonwebtoken');
const  prisma  = require('../config/prismaClient');
const { findUserById } = require('../dao/auth/auth');
const { image } = require('../config/cloudinaryConfig');


function getRoomId(userId1, userId2) {
  return [userId1, userId2].sort().join('_'); 
}




const setupSockets = (io) => {
    io.use( async (socket, next) => {
        const token = socket.handshake.auth.token;
        if (!token) {
            return next(new Error('Authentication error: No token provied'));
        }
        
        try{
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            
            const user = await findUserById(decoded.id);

            if (!user) {
                return next(new Error('Authentication error: User not found'));
            }

            socket.user = {
                id: user.id,
                first_name: user.first_name,
                last_name: user.last_name,
                role: user.user_roles[0].role,
                image : user.image,
            };
            next();
        }
        catch(err){
            console.error('Socket authentication error:', err.message);
            return next(new Error('Authentication error: Invalid token'));
        }
        
    });

    io.on('connection', (socket) => {
        if (socket.user) {
            console.log(`User connected: ${socket.user.first_name} ${socket.user.last_name}`);
        }

         socket.join(`user_${socket.user.id}`); //socket join the personal room

        // console.log(`User connected: ${socket.user.first_name} ${socket.user.last_name}`);
        
         socket.on("startConversation", async({to})=>{
            let from = socket.user.id;
            let roomId = getRoomId(from, to);  //create new room for conversation

           let newConversation = await prisma.conversations.create({
              data : {
                roomid : roomId,
              }
            });
            
            let conversationid = newConversation.id;

            //add participants to this conversation 
            let AddedParticipants = await prisma.conversation_participants.createMany({
              data : [
                { conversation_id : newConversation.id, user_id : from },
                { conversation_id : newConversation.id, user_id : to }
              ]
            })

            console.log("A new conversation is started and stored in conversation table..  from : ", from ," to : ", to, " roomid : ", roomId);
            
            socket.join(roomId);
        
            io.to(socket.id).emit("roomidforsender", {conversationid, roomId, to}); //to is displayed on user conversation subject
            console.log("user who initated joined the room and room id is sent to sender: ", socket.id);
         })
        
        socket.on("joinRoom", async(roomID, conversationId) => {
            socket.join(roomID);
            console.log("A user joint on this room : ", roomID);
            //when a client joins a room then all the chat_messages in that converstaion which are not sended by that user should me set as true at isRead field
            await prisma.chat_message.updateMany({
                where: {
                    conversation_id: conversationId,
                    sender_id: { not: socket.user.id },   // don’t mark your own messages
                    isRead: false
                },
                data: {
                    isRead: true,
                }
                });

                io.to(socket.id).emit("messagesRead", {
                    conversationId: conversationId,
                });
        });
        
           socket.on('sendMessage', async({conversationid, roomId, message,  }) => {
            let from = socket.user.id;
            let image = socket.user.image;

            let storedmsg = await prisma.chat_message.create({
              data : {
                sender_id : from ,
                content : message,
                type : 'TEXT',
                conversation_id : conversationid
              },
              include: {
                sender: { select: { id: true, first_name: true, last_name: true, image : true } }
              }
           });

           let messageid = storedmsg.id;
           let type = 'TEXT'
            io.to(roomId).emit('receiveMessage', { from, message , image, messageid ,type, conversationid}); //this will send the msg to client and client will emit an event messageRead if the current userid and the senderid are different to server
            console.log("message emited to room");
    

            const participants = await prisma.conversation_participants.findMany({
                where: { conversation_id: conversationid },
                include : {
                  user: {
                    select: { id: true, first_name: true, last_name: true, image: true }
                  }
                }
            });

            participants.forEach( p => {
              const otherUser = participants.find(u => u.user_id !== p.user_id);
              
               const personalizedPayload = {
                  id: conversationid,
                  room: roomId,
                  // show OTHER user’s name & image
                  title: `${otherUser.user.first_name} ${otherUser.user.last_name}`,
                  image: otherUser.user.image,
                  lastMessage: storedmsg.content,
                  lastMessageType : storedmsg.type,
                  isRead : storedmsg.isRead,
                  lastMessageFrom: `${storedmsg.sender.id}`,
                  lastMessageAt: storedmsg.createdAt
                };

              io.to(`user_${p.user_id}`).emit("conversationUpdated", personalizedPayload);
            });

          });
        
        socket.on("messageSeenByReceiver", async({messageid, conversationid})=>{
            console.log("messageid: ", messageid);

            await prisma.chat_message.update({
                where : {
                    id : messageid
                },
                data : {
                    isRead : true
                }
            })
            io.to(socket.id).emit("messagesRead", {conversationId : conversationid});
        })
       
        
        socket.on("leaveRoom", (roomId) => {
        socket.leave(roomId);
        console.log(`Socket ${socket.id} left room ${roomId}`);
        });

        // Join Group Room
        socket.on("joinGroup", async ({ groupId, userId }) => {
            try {
                // Verify user is member of the group
                const isMember = await groupDao.isUserMember(groupId, userId);
                if (!isMember) {
                    socket.emit('error', { message: 'You are not a member of this group' });
                    return;
                }

                socket.join(`group_${groupId}`);
                console.log(`User ${userId} joined group ${groupId}`);
                
                // Notify other group members
                socket.to(`group_${groupId}`).emit('userJoinedGroup', {
                    userId: userId,
                    groupId: groupId,
                    message: `${socket.user.first_name} joined the group`
                });
            } catch (error) {
                console.error('Error joining group:', error);
                socket.emit('error', { message: 'Failed to join group' });
            }
        });

        // Leave Group Room
        socket.on("leaveGroup", ({ groupId, userId }) => {
            socket.leave(`group_${groupId}`);
            console.log(`User ${userId} left group ${groupId}`);
            
            // Notify other group members
            socket.to(`group_${groupId}`).emit('userLeftGroup', {
                userId: userId,
                groupId: groupId,
                message: `${socket.user.first_name} left the group`
            });
        });

      
        socket.on("sendGroupMessage", async ({ groupId, userId, content, type = 'TEXT', media_url }) => {
            try {
                // Verify user is member of the group
                const isMember = await groupDao.isUserMember(groupId, userId);
                if (!isMember) {
                    socket.emit('error', { message: 'You are not a member of this group' });
                    return;
                }

                // Create message in database
                const message = await groupDao.createGroupMessage({
                    group_id: groupId,
                    sender_id: userId,
                    content,
                    type,
                    media_url: media_url || null,
                    timeStamp: new Date()
                });

                // Get message with sender details
                const messageWithDetails = await prisma.group_message.findUnique({
                    where: { id: message.id },
                    include: {
                        sender: {
                            select: {
                                id: true,
                                first_name: true,
                                last_name: true,
                                image: true
                            }
                        }
                    }
                });

                // Broadcast to all group members
                io.to(`group_${groupId}`).emit("newGroupMessage", messageWithDetails);
                console.log(`Group message sent in group ${groupId}`);
            } catch (error) {
                console.error("Error sending group message:", error);
                socket.emit('error', { message: 'Failed to send message' });
            }
        });

     
        socket.on("createGroupPost", async ({ groupId, userId, content, type = 'POST', title, media_url, is_pinned = false }) => {
            try {
                // Verify user is member of the group
                const isMember = await groupDao.isUserMember(groupId, userId);
                if (!isMember) {
                    socket.emit('error', { message: 'You are not a member of this group' });
                    return;
                }

                // Create post in database
                const post = await groupDao.createPost({
                    group_id: groupId,
                    user_id: userId,
                    type,
                    title: title || null,
                    content,
                    media_url: media_url || null,
                    is_pinned
                });

                // Get post with user details
                const postWithDetails = await prisma.group_post.findUnique({
                    where: { id: post.id },
                    include: {
                        user: {
                            select: {
                                id: true,
                                first_name: true,
                                last_name: true,
                                image: true
                            }
                        },
                        comments: true,
                        likes: true
                    }
                });

                // Broadcast to all group members
                io.to(`group_${groupId}`).emit("groupPostCreated", postWithDetails);
                console.log(`Post created in group ${groupId}`);
            } catch (error) {
                console.error("Error creating group post:", error);
                socket.emit('error', { message: 'Failed to create post' });
            }
        });

       
        socket.on("createGroupAnnouncement", async ({ groupId, userId, title, content, media_url }) => {
            try {
                // Verify user is admin of the group
                const isAdmin = await groupDao.isUserAdmin(groupId, userId);
                if (!isAdmin) {
                    socket.emit('error', { message: 'Only group admins can create announcements' });
                    return;
                }

                // Create announcement in database
                const announcement = await groupDao.createAnnouncement({
                    group_id: groupId,
                    user_id: userId,
                    title,
                    content,
                    media_url: media_url || null,
                    is_pinned: false
                });

                // Get announcement with user details
                const announcementWithDetails = await prisma.group_post.findUnique({
                    where: { id: announcement.id },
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

                // Broadcast to all group members
                io.to(`group_${groupId}`).emit("groupAnnouncementCreated", announcementWithDetails);
                console.log(`Announcement created in group ${groupId}`);
            } catch (error) {
                console.error("Error creating group announcement:", error);
                socket.emit('error', { message: 'Failed to create announcement' });
            }
        });

      
        socket.on("addComment", async ({ postId, userId, content, groupId }) => {
            try {
                // Verify user is member of the group
                const isMember = await groupDao.isUserMember(groupId, userId);
                if (!isMember) {
                    socket.emit('error', { message: 'You are not a member of this group' });
                    return;
                }

                // Create comment in database
                const comment = await groupDao.addComment({
                    postId,
                    userId,
                    content
                });

                // Get comment with user details
                const commentWithDetails = await prisma.comment.findUnique({
                    where: { id: comment.id },
                    include: {
                        user: {
                            select: {
                                id: true,
                                first_name: true,
                                last_name: true,
                                image: true
                            }
                        }
                    }
                });

                // Broadcast to all group members
                io.to(`group_${groupId}`).emit("commentAdded", {
                    comment: commentWithDetails,
                    postId: postId
                });
                console.log(`Comment added to post ${postId} in group ${groupId}`);
            } catch (error) {
                console.error("Error adding comment:", error);
                socket.emit('error', { message: 'Failed to add comment' });
            }
        });

      
        socket.on("addLike", async ({ postId, userId, groupId }) => {
            try {
                // Verify user is member of the group
                const isMember = await groupDao.isUserMember(groupId, userId);
                if (!isMember) {
                    socket.emit('error', { message: 'You are not a member of this group' });
                    return;
                }

                // Check if user already liked the post
                const existingLike = await prisma.like.findUnique({
                    where: {
                        post_id_user_id: {
                            post_id: postId,
                            user_id: userId
                        }
                    }
                });

                if (existingLike) {
                    // Remove like
                    await groupDao.removeLike(postId, userId);
                    io.to(`group_${groupId}`).emit("likeRemoved", {
                        postId: postId,
                        userId: userId
                    });
                    console.log(`Like removed from post ${postId} in group ${groupId}`);
                } else {
                    // Add like
                    const like = await groupDao.addLike({
                        post_id: postId,
                        user_id: userId
                    });

                    // Get like with user details
                    const likeWithDetails = await prisma.like.findUnique({
                        where: { id: like.id },
                        include: {
                            user: {
                                select: {
                                    id: true,
                                    first_name: true,
                                    last_name: true,
                                    image: true
                                }
                            }
                        }
                    });

                    // Broadcast to all group members
                    io.to(`group_${groupId}`).emit("likeAdded", {
                        like: likeWithDetails,
                        postId: postId
                    });
                    console.log(`Like added to post ${postId} in group ${groupId}`);
                }
            } catch (error) {
                console.error("Error handling like:", error);
                socket.emit('error', { message: 'Failed to handle like' });
            }
        });

      
        socket.on("addGroupMember", async ({ groupId, userId, newMemberId }) => {
            try {
                // Verify user is admin of the group
                const isAdmin = await groupDao.isUserAdmin(groupId, userId);
                if (!isAdmin) {
                    socket.emit('error', { message: 'Only group admins can add members' });
                    return;
                }

                // Add member to database
                const newMember = await groupDao.addMember({
                    group_id: groupId,
                    user_id: newMemberId,
                    role: 'MEMBER',
                    joined_at: new Date()
                });

                // Get member details
                const memberWithDetails = await prisma.group_member.findUnique({
                    where: { id: newMember.id },
                    include: {
                        user: {
                            select: {
                                id: true,
                                first_name: true,
                                last_name: true,
                                email: true,
                                image: true
                            }
                        }
                    }
                });

                // Broadcast to all group members
                io.to(`group_${groupId}`).emit("memberAdded", memberWithDetails);
                console.log(`Member added to group ${groupId}`);
            } catch (error) {
                console.error("Error adding group member:", error);
                socket.emit('error', { message: 'Failed to add member' });
            }
        });

        socket.on("removeGroupMember", async ({ groupId, userId, memberToRemoveId }) => {
            try {
                // Verify user is admin of the group
                const isAdmin = await groupDao.isUserAdmin(groupId, userId);
                if (!isAdmin) {
                    socket.emit('error', { message: 'Only group admins can remove members' });
                    return;
                }

                // Remove member from database
                await groupDao.removeMember(groupId, memberToRemoveId);

                // Broadcast to all group members
                io.to(`group_${groupId}`).emit("memberRemoved", {
                    userId: memberToRemoveId,
                    groupId: groupId
                });
                console.log(`Member removed from group ${groupId}`);
            } catch (error) {
                console.error("Error removing group member:", error);
                socket.emit('error', { message: 'Failed to remove member' });
            }
        });

        socket.on("updateGroupInfo", async ({ groupId, userId, name, description }) => {
            try {
                // Verify user is admin of the group
                const isAdmin = await groupDao.isUserAdmin(groupId, userId);
                if (!isAdmin) {
                    socket.emit('error', { message: 'Only group admins can update group info' });
                    return;
                }

                // Update group in database
                const updatedGroup = await groupDao.updateGroup(groupId, {
                    name: name || undefined,
                    description: description || undefined
                });

                // Broadcast to all group members
                io.to(`group_${groupId}`).emit("groupInfoUpdated", updatedGroup);
                console.log(`Group info updated for group ${groupId}`);
            } catch (error) {
                console.error("Error updating group info:", error);
                socket.emit('error', { message: 'Failed to update group info' });
            }
        });

    // Pin/Unpin Poll via Socket
    socket.on("pinPoll", async ({ pollId, groupId, userId }) => {
        try {
            // Verify user is admin of the group
            const isAdmin = await groupDao.isUserAdmin(groupId, userId);
            if (!isAdmin) {
                socket.emit('error', { message: 'Only group admins can pin polls' });
                return;
            }

            // Pin/Unpin poll in database
            const updated = await groupDao.pinPoll(pollId, userId);

            // Broadcast to all group members
            io.to(`group_${groupId}`).emit("pollPinned", {
                pollId: pollId,
                isPinned: updated.is_pinned,
                poll: updated,
                pinnedBy: {
                    id: userId,
                    first_name: socket.user.first_name,
                    last_name: socket.user.last_name
                }
            });
            console.log(`Poll ${pollId} ${updated.is_pinned ? 'pinned' : 'unpinned'} in group ${groupId}`);
        } catch (error) {
            console.error("Error pinning/unpinning poll:", error);
            socket.emit('error', { message: 'Failed to pin/unpin poll' });
        }
    });

       
        socket.on('disconnect', () => {
            console.log(`Socket User disconnected: ${socket.user.first_name}, id - ${socket.user.id}`);
        });
    });
};


module.exports = setupSockets;