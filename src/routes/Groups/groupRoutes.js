const express = require('express');
const router = express.Router();
const auth = require('../../middleware/auth');
const groupController = require('../../controllers/group/groupController'); // ✅ Check this path carefully

console.log('GroupController exports:', Object.keys(groupController)); // ✅ Good debug

router.post('/', auth, groupController.createGroup);
router.get('/', auth, groupController.getGroups);
router.post('/:groupId/join', auth, groupController.joinGroup);
router.post('/:groupId/posts', auth, groupController.createPost);
router.get('/:groupId/posts', auth, groupController.getPosts);
router.post('/:postId/comment', auth, groupController.createComment);
router.post('/:postId/like', auth, groupController.likePost);
router.post('/:groupId/messages', auth, groupController.sendMessage);
router.get('/:groupId/messages', auth, groupController.getMessages);
router.get('/:groupId/members', auth, groupController.getGroupMembers);

module.exports = router;
