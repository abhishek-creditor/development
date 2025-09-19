const  prisma  = require('../config/prismaClient');

function getRoomId(userId1, userId2) {
  return [userId1, userId2].sort().join('_'); 
}


const privateChatSocket = (io , socket)=>{
    if (socket.user) {
            console.log(`User connected: ${socket.user.first_name} ${socket.user.last_name}`);
        }

         socket.join(`user_${socket.user.id}`); //socket join the personal room

        
         socket.on("startConversation", async({to})=>{
            try{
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

                
                socket.join(roomId);
            
                io.to(socket.id).emit("roomidforsender", {conversationid, roomId, to}); //to is displayed on user conversation subject
            }catch(err){
                console.error("Error While starting conversation", err);
                socket.emit('error', { message: 'Failed to Start conversation' }); 
            }
         })
        
        socket.on("joinRoom", async(roomID, conversationId) => {
            try{
                socket.join(roomID);
                // console.log("A user joint on this room : ", roomID);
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

            }catch(err){
                console.error("Error While joining room of conversation", err);
                socket.emit('error', { message: 'Failed to join conversation' }); 
            }
        });
        
           socket.on('sendMessage', async({conversationid, roomId, message,  }) => {
            try{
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
                // console.log("message emited to room");
        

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

            }catch(err){
                console.error("Error on sending message in conversation", err);
                socket.emit('error', { message: 'Failed to send message' }); 
            }

          });
        
        socket.on("messageSeenByReceiver", async({messageid, conversationid})=>{
            try{
                await prisma.chat_message.update({
                    where : {
                        id : messageid
                    },
                    data : {
                        isRead : true
                    }
                })
                io.to(socket.id).emit("messagesRead", {conversationId : conversationid});

            }catch(err){
                console.error("Error on marking the message seen by receiver", err);
                socket.emit('error', { message: 'Failed to updating messaging seen by receiver' });
            }
        })
       
        
        socket.on("leaveRoom", (roomId) => {
            try{
                socket.leave(roomId);
            }catch(err){
                console.error("Error while leaving room by  socket", err);
                socket.emit('error', { message: 'Failed to leave room' });
            }
        });
}

module.exports = { privateChatSocket };