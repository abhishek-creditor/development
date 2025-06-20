const express = require('express');
const router = express.Router();
const commentController = require('../../controllers/group/commentController');

router.post('/create', commentController.createComment);
router.get('/:postId', commentController.getPostComments);

module.exports = router;
