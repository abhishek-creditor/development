const express = require('express');
const router = express.Router();
const messageController = require('../../controllers/group/messageController');
const { uploadMediaToCloudinary } = require('../../middleware/uploadMiddleware');
const { verifyToken } = require('../../middleware/authMiddleware');

router.post('/', verifyToken, uploadMediaToCloudinary, messageController.sendMessage);
router.get('/:group_id', verifyToken, messageController.getMessagesByGroup);

module.exports = router;
