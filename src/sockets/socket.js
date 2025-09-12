const jwt = require('jsonwebtoken');
const  prisma  = require('../config/prismaClient');
const { findUserById } = require('../dao/auth/auth');
const { image } = require('../config/cloudinaryConfig');


function getRoomId(userId1, userId2) {
  return [userId1, userId2].sort().join('_'); // e.g., "user123_user456"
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
    console.log(
      `User connected: ${socket.user.first_name} ${socket.user.last_name}`
    );
  }
  socket.join(`user_${socket.user.id}`);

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
        
          socket.on("joinRoom", (roomID)=>{
            socket.join(roomID);
            console.log("A user joint on this room : ", roomID);
          });
        
           socket.on('sendMessage', async({conversationid, roomId, message,  }) => {
            let from = socket.user.id;
            let image = socket.user.image;

          io.to(roomId).emit('receiveMessage', { from, message , image});
           console.log("message emited to room");
    
            let storedmsg = await prisma.chat_message.create({
              data : {
                sender_id : from ,
                content : message,
                conversation_id : conversationid
              },
              include: {
                sender: { select: { id: true, first_name: true, last_name: true, image : true } }
              }
           });

            const participants = await prisma.conversation_participants.findMany({
                where: { conversation_id: conversationid },
                include : {
                  user: {
                    select: { id: true, first_name: true, last_name: true, image: true }
                  }
                }
            });

            // const updatePayload = {
            //   id: conversationid,
            //   room: roomId,
              // title : storedmsg? `${storedmsg.sender.first_name} ${storedmsg.sender.last_name}` : "unknown",
              // image : storedmsg.sender.image,
            //   lastMessage: storedmsg.content,
            //   lastMessageFrom: `${storedmsg.sender.first_name} ${storedmsg.sender.last_name}`,
            //   lastMessageAt: storedmsg.createdAt
            // };

            participants.forEach( p => {
              const otherUser = participants.find(u => u.user_id !== p.user_id);
              
               const personalizedPayload = {
                  id: conversationid,
                  room: roomId,
                  // show OTHER user’s name & image
                  title: `${otherUser.user.first_name} ${otherUser.user.last_name}`,
                  image: otherUser.user.image,
                  lastMessage: storedmsg.content,
                  lastMessageFrom: `${storedmsg.sender.first_name} ${storedmsg.sender.last_name}`,
                  lastMessageAt: storedmsg.createdAt
                };

              io.to(`user_${p.user_id}`).emit("conversationUpdated", personalizedPayload);
            });

          });
        

        socket.on('disconnect', () => {
            console.log(`Socket User disconnected: ${socket.user.first_name}, id - ${socket.user.id}`);
        });
    });
};


module.exports = setupSockets;