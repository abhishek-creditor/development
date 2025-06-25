const express = require('express');
const router = express.Router();
const commentController = require('../../controllers/group/commentController');
const { verifyToken } = require('../../middleware/authMiddleware');

router.post('/create', verifyToken, commentController.createComment);
router.get('/:post_id', verifyToken, commentController.getCommentsByPost);
router.delete('/:id', verifyToken, commentController.deleteComment);

module.exports = router;
