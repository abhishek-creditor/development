const express = require('express');
const router = express.Router();
const postController = require('../../controllers/group/postController');
const { verifyToken } = require('../../middleware/authMiddleware');

router.post('/create', verifyToken, postController.createPost);
router.get('/:group_id', verifyToken, postController.getGroupPosts);
router.get('/announcements/:group_id', verifyToken, postController.getAnnouncementsByGroup);
router.delete('/:id', verifyToken, postController.deletePost);

module.exports = router;
