const express = require('express');
const router = express.Router();
let {storeConversation, LoadPreviousConversation, StoreMessage, searchUser, getAllConversations, sendImageController} = require('../../controllers/messages/privateMessaging');
const {verifyToken, accessTo} = require('../../middleware/authMiddleware');
const {mediaUploadMiddleware } = require('../../middleware/mediaUploadMiddleware')
router.use(verifyToken);

router.get("/getAllConversation", getAllConversations);
// router.post("/startnewconversation", storeConversation); //we create a new room and store the conversation/room id conversation table
router.post("/PreviousConversation", LoadPreviousConversation ); //we join the previously created room
router.post("/sendMessage", StoreMessage); // we also get the conversation/room id, user1 , user2 id  //we store the message in database and also emitt in room
router.post("/search", searchUser);
router.post("/sendimage", mediaUploadMiddleware, sendImageController);





module.exports = router;