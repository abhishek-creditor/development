const express = require('express');
const app = express();
const { createServer } = require('node:http');
const server = createServer(app);
const { join } = require('node:path');
const { Server } = require('socket.io');
const io = new Server(server);
const {storeToConversationDB, getAllConversationMessages, storeMsg , getallConversationIds, StoreMediaMessage} = require('../../dao/messages/StoreMessagesandConversation.js');
const { errorResponse, successResponse } = require('../../utils/apiResponse.js');
const messages = require('../../utils/messages.js');
const { uploadToS3 } = require("../../utils/privateChatImageAws.js");
function getRoomId(userId1, userId2) {
  return [userId1, userId2].sort().join('_'); // e.g., "user123_user456"
}

const getSocketInstance = (req) => {
  return req.app.get('io');
};

const getAllConversations = async(req, res)=>{ //console.log("this function will get back all the rooms/conversation for a particular user");
   let userid = req.user.id;
   let allConversationIds = await getallConversationIds(userid);
   res.json({allConversationIds});
}

const storeConversation = async(req, res)=>{
   let receiver_id = req.body.reciverid;
   let sender_id = req.user.id;
   let conversationId =  getRoomId(sender_id, receiver_id);
   await storeToConversationDB(conversationId, sender_id, receiver_id);
   res.send("a new conversation is stored in the database with the respective sender and receiver");
    
}

const LoadPreviousConversation = async(req, res)=>{  // console.log("this is load converstion controller");
    let conversationid = req.body.conversationid;
    let messages = await getAllConversationMessages(conversationid);
    res.json({messages});
} 


const StoreMessage = async (req, res)=>{
    let roomid = req.body.roomid;
    let msg = req.body.message;
    let sender = req.body.senderid;
    let receiver = req.body.receiver;
    await storeMsg(roomid, msg ,sender, receiver );
    res.json({ result :"message stored succesfully"});    
} 

const searchUser = (req, res)=>{
    console.log("this searches user in the database"); 
}


const sendImageController = async(req, res)=>{
    try{
       const userId = req.user.id;
       const file =  req.file;
       const { conversation_id, roomId } = req.body;

       if(!file){
        return errorResponse(req, res, 500, messages.INTERNAL_SERVER_ERROR);
       }

       const randomString = Math.random().toString(36).substring(2);
        let fileName = `${Date.now()}-${randomString}-${file.originalname}`;

        const uploadedImage = await uploadToS3(
                file.buffer,
                fileName,
                file.mimetype,
                {
                    'original-name': file.originalname,
                    'uploaded-by': userId,
                    'upload-date': new Date().toISOString()
                }     
            );
           
            let ImageUrl = uploadedImage.Location;
            let type = 'IMAGE'

            let messageStored =  await StoreMediaMessage(ImageUrl, conversation_id, userId, type);

          const io = getSocketInstance(req);
          if(io){
            let from = messageStored.sender.id;
            let message = messageStored.content;
            let messageid =  messageStored.id;
            let conversationid = messageStored.conversation_id;
            let image = messageStored.sender.image;
            let type = messageStored.type;
            io.to(roomId).emit('receiveMessage', { from, message, type , image, messageid , conversationid});
            console.log("message image emited to room");
          }

        return successResponse(req, res, messageStored, 200, messages.MESSAGE_SENT_SUCCESSFULLY )
    }
    catch(err){
        console.log("error in uploading image to AWS and storing in database");
        return errorResponse(req, res, 500, messages.INTERNAL_SERVER_ERROR);
    }
}

module.exports = {getAllConversations ,
                    storeConversation, 
                    LoadPreviousConversation, 
                    StoreMessage, 
                    searchUser, 
                    sendImageController,
                };