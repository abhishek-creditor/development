const express = require('express');
const router = express.Router();
const messageController = require('../../controllers/group/messageController');

router.post('/send', messageController.sendMessage);
router.get('/:groupId', messageController.getMessages);

module.exports = router;
