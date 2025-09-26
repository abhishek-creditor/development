const express = require('express');
const router = express.Router();
let {getConversationMessages,  getAllConversations, deleteMessage, sendImageController, deleteConversation} = require('../../controllers/messages/privateChatController');
const {verifyToken} = require('../../middleware/authMiddleware');
const {mediaUploadMiddleware } = require('../../middleware/mediaUploadMiddleware')
router.use(verifyToken);

router.get("/getAllConversation", getAllConversations);
router.post("/conversation/messages", getConversationMessages ); //we join the previously created room
router.post("/sendimage", mediaUploadMiddleware, sendImageController);
router.delete("/message/delete", deleteMessage);
router.delete("/conversation/delete", deleteConversation );




module.exports = router;