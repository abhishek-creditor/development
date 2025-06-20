const express = require('express');
const router = express.Router();
const postController = require('../../controllers/group/postController');

router.post('/create', postController.createPost);
router.get('/:groupId', postController.getGroupPosts);
router.delete('/:postId', postController.deletePost);

module.exports = router;
