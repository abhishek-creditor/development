const express = require('express');
const router = express.Router();
const commentController = require('../../controllers/group/commentController');

// Create comment
router.post('/', commentController.createComment);

// Get all comments for a post
router.get('/:post_id', commentController.getCommentsByPost);

// Delete a comment
router.delete('/:id', commentController.deleteComment);

module.exports = router;
