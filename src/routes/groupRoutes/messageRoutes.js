const express = require('express');
const router = express.Router();

const messageController = require('../../controllers/group/messageController');
const { uploadMediaToCloudinary } = require('../../middleware/uploadMiddleware');

// ✅ Send a group message (text / media / voice)
router.post('/', uploadMediaToCloudinary, messageController.sendMessage);

// ✅ Get all messages for a group
router.get('/:group_id', messageController.getMessagesByGroup);

module.exports = router;
